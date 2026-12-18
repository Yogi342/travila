(function () {
  "use strict";

  window.initTravilaEarth = function (containerId, onSelectPlace) {
    var container = document.getElementById(containerId);
    if (!container || !window.THREE) return;

    var width = container.clientWidth || 500;
    var height = container.clientHeight || 460;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    var targetCamZ = 3.05;
    camera.position.z = targetCamZ;

    var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.95));
    var dirLight = new THREE.DirectionalLight(0xfefa17, 1.15);
    dirLight.position.set(5, 3, 5);
    scene.add(dirLight);
    var rimLight = new THREE.DirectionalLight(0x38bdf8, 0.9);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    // Starfield
    var starsGeo = new THREE.BufferGeometry();
    var starCount = 500;
    var starPos = new Float32Array(starCount * 3);
    for (var i = 0; i < starCount * 3; i++) {
      starPos[i] = (Math.random() - 0.5) * 18;
    }
    starsGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    scene.add(new THREE.Points(starsGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.03, transparent: true, opacity: 0.75 })));

    var globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Procedural Earth Texture
    var texCanvas = document.createElement("canvas");
    texCanvas.width = 1024;
    texCanvas.height = 512;
    var ctx = texCanvas.getContext("2d");

    var oceanGrad = ctx.createLinearGradient(0, 0, 0, 512);
    oceanGrad.addColorStop(0, "#0b1936");
    oceanGrad.addColorStop(0.5, "#102d5c");
    oceanGrad.addColorStop(1, "#09152b");
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, 1024, 512);

    ctx.strokeStyle = "rgba(56, 189, 248, 0.16)";
    ctx.lineWidth = 1;
    for (var gx = 0; gx < 1024; gx += 64) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 512); ctx.stroke();
    }
    for (var gy = 0; gy < 512; gy += 64) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(1024, gy); ctx.stroke();
    }

    ctx.fillStyle = "#1f537a";
    ctx.strokeStyle = "rgba(254, 250, 23, 0.5)";
    ctx.lineWidth = 1.8;
    var blobs = [
      [[150, 90], [290, 80], [310, 160], [240, 220], [175, 190]],
      [[255, 245], [335, 265], [320, 390], [275, 420], [250, 320]],
      [[480, 95], [585, 85], [600, 155], [510, 175], [475, 145]],
      [[490, 195], [610, 200], [625, 315], [555, 395], [495, 310]],
      [[600, 75], [840, 95], [875, 205], [750, 245], [615, 185]],
      [[785, 315], [875, 320], [885, 390], [795, 395]]
    ];
    blobs.forEach(function (poly) {
      ctx.beginPath();
      poly.forEach(function (pt, idx) {
        if (idx === 0) ctx.moveTo(pt[0], pt[1]);
        else ctx.lineTo(pt[0], pt[1]);
      });
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });

    var earthMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 64, 64),
      new THREE.MeshPhongMaterial({ map: new THREE.CanvasTexture(texCanvas), specular: new THREE.Color(0x38bdf8), shininess: 20 })
    );
    globeGroup.add(earthMesh);

    globeGroup.add(new THREE.Mesh(
      new THREE.SphereGeometry(1.015, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.09 })
    ));

    globeGroup.add(new THREE.Mesh(
      new THREE.SphereGeometry(1.12, 48, 48),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.14, side: THREE.BackSide })
    ));

    function latLonToVec3(lat, lon, r) {
      var phi = (90 - lat) * (Math.PI / 180);
      var theta = (lon + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
    }

    var cities = [
      { slug: "new-york", name: "New York", country: "USA", price: 240, lat: 40.71, lon: -74.0 },
      { slug: "paris", name: "Paris", country: "France", price: 225, lat: 48.85, lon: 2.35 },
      { slug: "venice", name: "Venice", country: "Italy", price: 189, lat: 45.44, lon: 12.31 },
      { slug: "london", name: "London", country: "UK", price: 210, lat: 51.5, lon: -0.12 },
      { slug: "lisbon", name: "Lisbon", country: "Portugal", price: 155, lat: 38.72, lon: -9.13 },
      { slug: "budapest", name: "Budapest", country: "Hungary", price: 129, lat: 47.49, lon: 19.04 },
      { slug: "ottawa", name: "Ottawa", country: "Canada", price: 145, lat: 45.42, lon: -75.69 },
      { slug: "amsterdam", name: "Amsterdam", country: "Netherlands", price: 165, lat: 52.36, lon: 4.9 }
    ];

    var activeSlug = "venice";
    var autoSpin = true;
    var hudPins = [];
    var pinMeshes = [];

    cities.forEach(function (city) {
      var pos = latLonToVec3(city.lat, city.lon, 1.028);
      var pin = new THREE.Mesh(
        new THREE.SphereGeometry(0.028, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xfefa17 })
      );
      pin.position.copy(pos);
      pin.userData = city;
      globeGroup.add(pin);
      pinMeshes.push(pin);

      // Clickable HTML HUD Pin
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "earth-hud-pin" + (city.slug === activeSlug ? " active" : "");
      btn.innerHTML = '<span class="pin-dot"></span>' + city.name;
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        selectCity(city);
      });
      container.appendChild(btn);
      hudPins.push({ city: city, el: btn, localPos: pos.clone() });
    });

    // Animated Flight Arcs
    var routes = [
      [cities[0], cities[1]],
      [cities[1], cities[2]],
      [cities[3], cities[4]],
      [cities[6], cities[7]],
      [cities[2], cities[5]]
    ];
    var travelers = [];
    routes.forEach(function (pair, idx) {
      var start = latLonToVec3(pair[0].lat, pair[0].lon, 1.02);
      var end = latLonToVec3(pair[1].lat, pair[1].lon, 1.02);
      var mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(1.32);
      var curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      globeGroup.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(curve.getPoints(48)),
        new THREE.LineBasicMaterial({ color: idx % 2 === 0 ? 0xfefa17 : 0xff5a3c, transparent: true, opacity: 0.65 })
      ));
      var dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.022, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      globeGroup.add(dot);
      travelers.push({ curve: curve, mesh: dot, t: idx * 0.2 });
    });

    var isDragging = false;
    var prevMouse = { x: 0, y: 0 };
    var targetRotY = -((12.31 * Math.PI) / 180) - Math.PI / 2;
    var targetRotX = ((45.44 * Math.PI) / 180) * 0.55;

    function selectCity(city) {
      activeSlug = city.slug;
      autoSpin = false;
      targetRotY = -(city.lon * Math.PI) / 180 - Math.PI / 2;
      targetRotX = (city.lat * Math.PI) / 180 * 0.55;
      targetCamZ = 2.65;
      hudPins.forEach(function (h) {
        h.el.classList.toggle("active", h.city.slug === city.slug);
      });
      if (onSelectPlace) onSelectPlace(city);
      setTimeout(function () {
        targetCamZ = 3.0;
        autoSpin = true;
      }, 3500);
    }

    window.focusTravilaEarthCity = function (slug) {
      var city = cities.find(function (c) { return c.slug === slug; });
      if (city) selectCity(city);
    };

    renderer.domElement.addEventListener("pointerdown", function (e) {
      isDragging = true;
      autoSpin = false;
      prevMouse = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener("pointermove", function (e) {
      if (!isDragging) return;
      var dx = e.clientX - prevMouse.x;
      var dy = e.clientY - prevMouse.y;
      targetRotY += dx * 0.008;
      targetRotX = Math.max(-0.85, Math.min(0.85, targetRotX + dy * 0.008));
      prevMouse = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener("pointerup", function () {
      isDragging = false;
    });

    var raycaster = new THREE.Raycaster();
    var pointer = new THREE.Vector2();
    renderer.domElement.addEventListener("click", function (e) {
      var rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      var hits = raycaster.intersectObjects(pinMeshes);
      if (hits.length > 0) selectCity(hits[0].object.userData);
    });

    function animate() {
      requestAnimationFrame(animate);
      if (!isDragging && autoSpin) {
        targetRotY += 0.0018;
      }
      globeGroup.rotation.y += (targetRotY - globeGroup.rotation.y) * 0.07;
      globeGroup.rotation.x += (targetRotX - globeGroup.rotation.x) * 0.07;
      camera.position.z += (targetCamZ - camera.position.z) * 0.06;

      travelers.forEach(function (tr) {
        tr.t = (tr.t + 0.005) % 1;
        tr.mesh.position.copy(tr.curve.getPoint(tr.t));
      });

      // Project HUD Pins to 2D screen space
      var w = container.clientWidth || 500;
      var h = container.clientHeight || 460;
      globeGroup.updateMatrixWorld();
      hudPins.forEach(function (hp) {
        var worldVec = hp.localPos.clone().applyMatrix4(globeGroup.matrixWorld);
        var isFront = worldVec.z > 0.15;
        if (!isFront) {
          hp.el.style.opacity = "0";
          hp.el.style.pointerEvents = "none";
          return;
        }
        var projected = worldVec.project(camera);
        var x = (projected.x * 0.5 + 0.5) * w;
        var y = (-projected.y * 0.5 + 0.5) * h;
        hp.el.style.left = x + "px";
        hp.el.style.top = y + "px";
        hp.el.style.opacity = "1";
        hp.el.style.pointerEvents = "auto";
      });

      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener("resize", function () {
      var w = container.clientWidth || 500;
      var h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
  };
})();

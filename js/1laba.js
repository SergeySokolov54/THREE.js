import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';



window.onload = function() {

        // функция для орбиты перенести вверх
    let orbit = function(radiusX, radiusZ){
        this.radiusX = radiusX;
        this.radiusZ = radiusZ;

        this.draw = function(scene){
            let orbitGeometry = new THREE.BufferGeometry();
            let orbitMaterial = new THREE.PointsMaterial({color: 0xbfbfbf, size: 1, sizeAttenuation: false});
            let pointOrbitCount = 50000;
            let orbitPosition = new Float32Array(pointOrbitCount * 3);

            for(let i = 0; i < pointOrbitCount; i++) {
                let x = Math.sin(180/Math.PI*i)*radiusX;
                let z = Math.cos(180/Math.PI*i)*radiusZ;

                orbitPosition[i * 3] = x;
                orbitPosition[i * 3 + 1] = 0;
                orbitPosition[i * 3 + 2] = z;
            }

            orbitGeometry.setAttribute('position', new THREE.BufferAttribute(orbitPosition, 3));
            let orbitPlanet = new THREE.Points(orbitGeometry, orbitMaterial);
            orbitPlanet.castShadow = true;
            scene.add(orbitPlanet);
        }
    }



    let width = window.innerWidth;
    let height = window.innerHeight;

    let canvas = document.getElementById('canvas');

    // растягивание на весь экран
    canvas.setAttribute('width', width);
    canvas.setAttribute('height', height);

    let renderer = new THREE.WebGLRenderer({canvas: canvas, antialias: true});
    renderer.setPixelRatio(window.devicePixelRatio); // Для четкости на дорогих экранах
    renderer.shadowMap.enabled = true; // Без этой строки теней не будет
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Для мягких теней
    renderer.setClearColor(0x000000);

    let scene = new THREE.Scene();

    let camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 200000);
    camera.position.set(0, 8000, 26000);
    camera.rotation.z = -Math.PI / 20;
    camera.rotation.x = -Math.PI / 10;

    // Цвет белый, интенсивность 3, дистанция 50000
    let sunLight = new THREE.PointLight(0xffffff, 3, 50000); 
    sunLight.position.set(0, 0, 0); 

    // Настройка теней
    sunLight.castShadow = true; 
    sunLight.shadow.mapSize.width = 2048; 
    sunLight.shadow.mapSize.height = 2048; 

    scene.add(sunLight);

    let light = new THREE.AmbientLight(0x999999);
    scene.add(light);



    let starsGeometry = new THREE.BufferGeometry();
    let starsMaterial = new THREE.PointsMaterial({color: 0xffffff, opacity: 0.5, transparent: true, size: 1, sizeAttenuation: false});
    let starsPointCount = 10000;
    let pointsStars = new Float32Array(starsPointCount * 3);

    for (let i = 0; i < starsPointCount; i++) {
        // Звезды должны быть ДАЛЕКО за пределами орбит (минимум 50 000 - 100 000)
        let distance = 100000; 
        
        // Генерируем случайную точку внутри огромной сферы
        let x = (Math.random() - 0.5) * 2 * distance;
        let y = (Math.random() - 0.5) * 2 * distance;
        let z = (Math.random() - 0.5) * 2 * distance;

        pointsStars[i * 3] = x;
        pointsStars[i * 3 + 1] = y;
        pointsStars[i * 3 + 2] = z;
    }
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(pointsStars, 3));
    let stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);


    // солнце
    let geometrySun = new THREE.SphereGeometry(2300,80,80);
    let sun_loader = new THREE.TextureLoader();
    let sun_texture = sun_loader.load('../img/sun.png');
    sun_texture.anisotropy = 16;
    let sun_mat = new THREE.MeshBasicMaterial({ map: sun_texture });
    let sun = new THREE.Mesh(geometrySun, sun_mat);
    sun.castShadow = true;   // Планета отбрасывает тень
    sun.receiveShadow = true; // На планету может падать тень 
    scene.add(sun);

    // меркурий
    let geometryMercury = new THREE.SphereGeometry(60, 20, 20);
    let mercury_loader = new THREE.TextureLoader();
    let mercury_texture = mercury_loader.load('../img/mercury.png');
    mercury_texture.anisotropy = 16;
    let mercury_mat = new THREE.MeshPhongMaterial({map: mercury_texture});
    let mercury = new THREE.Mesh(geometryMercury,mercury_mat);
    mercury.castShadow = true;   // Планета отбрасывает тень
    mercury.receiveShadow = true; // На планету может падать тень 
    let orbitMercury = new orbit(4000,4000);
    orbitMercury.draw(scene);
    
    scene.add(mercury);

    // венера
    let geometryVenera = new THREE.SphereGeometry(90, 20, 20);
    let venera_loader = new THREE.TextureLoader();
    let venera_texture = venera_loader.load('../img/venera.png');
    venera_texture.anisotropy = 16;
    let venera_mat = new THREE.MeshPhongMaterial({map: venera_texture});
    let venera = new THREE.Mesh(geometryVenera,venera_mat);
    venera.castShadow = true;   // Планета отбрасывает тень
    venera.receiveShadow = true; // На планету может падать тень 
    let orbitVenera = new orbit(5000,5000);
    orbitVenera.draw(scene);
    scene.add(venera);

    // земля
    let geometryEarth = new THREE.SphereGeometry(100, 40, 40);
    let earth_loader = new THREE.TextureLoader();
    let earth_texture = earth_loader.load('../img/earth.png');
    earth_texture.anisotropy = 16;
    let earth_mat = new THREE.MeshPhongMaterial({map: earth_texture});
    let earth = new THREE.Mesh(geometryEarth,earth_mat);

    // орбита земли
    let earthOrbitGeometry = new THREE.BufferGeometry();
    let earthOrbitMaterial = new THREE.PointsMaterial({color: 0xffffff, size: 1, sizeAttenuation: false});
    let pointOrbitEarthCount = 200000;
    let earthOrbitPosition = new Float32Array(pointOrbitEarthCount * 3);


    for(let i = 0; i < pointOrbitEarthCount; i++) {
        let x = Math.sin(180/Math.PI*i)*7500;
        let z = Math.cos(180/Math.PI*i)*1700;

        earthOrbitPosition[i * 3] = x;
        earthOrbitPosition[i * 3 + 1] = 0;
        earthOrbitPosition[i * 3 + 2] = z;
    }
    earthOrbitGeometry.setAttribute('position', new THREE.BufferAttribute(earthOrbitPosition, 3));
    let orbitEarth = new THREE.Points(earthOrbitGeometry, earthOrbitMaterial);
    orbitEarth.castShadow = true;
    scene.add(orbitEarth);

    earth.castShadow = true;   // Планета отбрасывает тень
    earth.receiveShadow = true; // На планету может падать тень 
    scene.add(earth);

    // марс
    let geometryMars = new THREE.SphereGeometry(80, 20, 20);
    let mars_loader = new THREE.TextureLoader();
    let mars_texture = mars_loader.load('../img/mars.png');
    mars_texture.anisotropy = 16;
    let mars_mat = new THREE.MeshPhongMaterial({map: mars_texture});
    let mars = new THREE.Mesh(geometryMars,mars_mat);
    mars.castShadow = true;   // Планета отбрасывает тень
    mars.receiveShadow = true; // На планету может падать тень
    let orbitMars = new orbit(8000,8000);
    orbitMars.draw(scene);
    scene.add(mars);

    // юпитер
    let geometryUpiter = new THREE.SphereGeometry(400, 160, 160);
    let upiter_loader = new THREE.TextureLoader();
    let upiter_texture = upiter_loader.load('../img/upiter.png');
    upiter_texture.anisotropy = 16;
    let upiter_mat = new THREE.MeshPhongMaterial({map: upiter_texture});
    let upiter = new THREE.Mesh(geometryUpiter,upiter_mat);
    upiter.castShadow = true;   // Планета отбрасывает тень
    upiter.receiveShadow = true; // На планету может падать тень
    let orbitUpiter = new orbit(10000,10000);
    orbitUpiter.draw(scene);
    scene.add(upiter);

    // сатурн
    let geometrySaturn = new THREE.SphereGeometry(300, 100, 100);
    let saturn_loader = new THREE.TextureLoader();
    let saturn_texture = saturn_loader.load('../img/saturn.png');
    saturn_texture.anisotropy = 16;
    let saturn_mat = new THREE.MeshPhongMaterial({map: saturn_texture});
    let saturn = new THREE.Mesh(geometrySaturn,saturn_mat);

    let ringSaturnGeometry = new THREE.BufferGeometry();
    let materialRing = new THREE.PointsMaterial({ color: 0x3A3A3A, size: 1, sizeAttenuation: false});
    const pointCount = 20000;
    const positions = new Float32Array(pointCount * 3);
    for(let i = 0; i < pointCount; i++){
        let x = Math.sin(Math.PI/180*i)*(550-i/80);
        let y = Math.random()*20;
        let z = Math.cos(Math.PI/180*i)*(550-i/80);

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;
    }
    ringSaturnGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    let ring = new THREE.Points(ringSaturnGeometry, materialRing);
    ring.castShadow = true;
    scene.add(ring);

    saturn.castShadow = true;   // Планета отбрасывает тень
    saturn.receiveShadow = true; // На планету может падать тень
    let orbitSaturn = new orbit(12000,12000);
    orbitSaturn.draw(scene);
    scene.add(saturn);

    // уран
    let geometryUran = new THREE.SphereGeometry(200, 80, 80);
    let uran_loader = new THREE.TextureLoader();
    let uran_texture = uran_loader.load('../img/uran.png');
    uran_texture.anisotropy = 16;
    let uran_mat = new THREE.MeshPhongMaterial({map: uran_texture,});
    let uran = new THREE.Mesh(geometryUran,uran_mat);
    uran.castShadow = true;   // Планета отбрасывает тень
    uran.receiveShadow = true; // На планету может падать тень
    let orbitUran = new orbit(14000,14000);
    orbitUran.draw(scene);
    scene.add(uran);

    // нептун
    let geometryNeptun = new THREE.SphereGeometry(250, 90, 90);
    let neptun_loader = new THREE.TextureLoader();
    let neptun_texture = neptun_loader.load('../img/neptun.png');
    neptun_texture.anisotropy = 16;
    let neptun_mat = new THREE.MeshPhongMaterial({map: neptun_texture});
    let neptun = new THREE.Mesh(geometryNeptun,neptun_mat);
    neptun.castShadow = true;   // Планета отбрасывает тень
    neptun.receiveShadow = true; // На планету может падать тень
    let orbitNeptun = new orbit(14000,14000);
    orbitNeptun.draw(scene);
    scene.add(neptun);

    // плутон
    let geometryPluton = new THREE.SphereGeometry(60, 20, 20);
    let pluton_loader = new THREE.TextureLoader();
    let pluton_texture = pluton_loader.load('../img/pluton.png');
    pluton_texture.anisotropy = 1;
    let pluton_mat = new THREE.MeshPhongMaterial({map: pluton_texture});
    let pluton = new THREE.Mesh(geometryPluton,pluton_mat);
    pluton.castShadow = true;   // Планета отбрасывает тень
    pluton.receiveShadow = true; // На планету может падать тень
    let orbitPluton = new orbit(16000,16000);
    orbitPluton.draw(scene);
    scene.add(pluton);


    let t = 0;
    let rendering = function() {

        requestAnimationFrame(rendering);

        t += 0.01;
        
        sun.rotation.y += 0.001;

        mercury.position.z = Math.sin(t*0.3)*4000;
        mercury.position.x = Math.cos(t*0.3)*4000;
        mercury.rotation.y += 0.05;

        venera.position.x = Math.sin(t*0.2)*5000;
        venera.position.z = Math.cos(t*0.2)*5000;
        venera.rotation.y += 0.02;

        earth.position.x = Math.sin(t*0.5)*7500;
        earth.position.z = Math.cos(t*0.5)*1700;
        earth.rotation.y += 0.02;

        mars.position.x = Math.sin(t*0.08)*8000;
        mars.position.z = Math.cos(t*0.08)*8000;
        mars.rotation.y += 0.02;

        upiter.position.x = Math.sin(t*0.04)*10000;
        upiter.position.z = Math.cos(t*0.04)*10000;
        upiter.rotation.y += 0.01;

        saturn.position.x = Math.sin(t*0.02)*12000;
        saturn.position.z = Math.cos(t*0.02)*12000;
        saturn.rotation.y += 0.01;

        ring.position.x = saturn.position.x;
        ring.position.z = saturn.position.z;
        ring.rotation.y -= 0.001;

        uran.position.x = Math.sin(t*0.01)*14000;
        uran.position.z = Math.cos(t*0.01)*14000;
        uran.rotation.y += 0.01;


        neptun.position.x = Math.sin(t*0.008)*16000;
        neptun.position.z = Math.cos(t*0.008)*16000;
        neptun.rotation.y += 0.008;


        renderer.render(scene, camera);

    };

    rendering();

}

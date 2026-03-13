import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';



window.onload = function() {
    let width = window.innerWidth;
    let height = window.innerHeight;

    let canvas = document.getElementById('canvas');

    // растягивание на весь экран
    canvas.setAttribute('width', width);
    canvas.setAttribute('height', height);

    let renderer = new THREE.WebGLRenderer({canvas: canvas});
    renderer.shadowMap.enabled = true; // Без этой строки теней не будет
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Для мягких теней
    renderer.setClearColor(0x000000);

    let scene = new THREE.Scene();

    let camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 500000);
    camera.position.set(0, 1000, 20000);
    camera.rotation.z = -Math.PI / 20;

    // Цвет белый, интенсивность 3, дистанция 50000
    let sunLight = new THREE.PointLight(0xffffff, 3, 50000); 
    sunLight.position.set(0, 0, 0); 

    // Настройка теней
    sunLight.castShadow = true; 
    sunLight.shadow.mapSize.width = 2048; 
    sunLight.shadow.mapSize.height = 2048; 

    scene.add(sunLight);

    let light = new THREE.AmbientLight(0x222222);
    scene.add(light);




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
    scene.add(venera);

    // земля
    let geometryEarth = new THREE.SphereGeometry(100, 40, 40);
    let earth_loader = new THREE.TextureLoader();
    let earth_texture = earth_loader.load('../img/earth.png');
    earth_texture.anisotropy = 16;
    let earth_mat = new THREE.MeshPhongMaterial({map: earth_texture});
    let earth = new THREE.Mesh(geometryEarth,earth_mat);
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
    scene.add(upiter);

    // сатурн
    let geometrySaturn = new THREE.SphereGeometry(300, 100, 100);
    let saturn_loader = new THREE.TextureLoader();
    let saturn_texture = saturn_loader.load('../img/saturn.png');
    saturn_texture.anisotropy = 16;
    let saturn_mat = new THREE.MeshPhongMaterial({map: saturn_texture});
    let saturn = new THREE.Mesh(geometrySaturn,saturn_mat);
    saturn.castShadow = true;   // Планета отбрасывает тень
    saturn.receiveShadow = true; // На планету может падать тень 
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

        uran.position.x = Math.sin(t*0.01)*14000;
        uran.position.z = Math.cos(t*0.01)*14000;
        uran.rotation.y += 0.01;


        neptun.position.x = Math.sin(t*0.008)*16000;
        neptun.position.z = Math.cos(t*0.008)*16000;
        neptun.rotation.y += 0.008;


        renderer.render(scene, camera);

    };

    rendering();
    // //кубы
    // let geometryCubeBig = new THREE.PlaneGeometry(3,3,5,5);
    // let materialCubeBig = new THREE.MeshNormalMaterial({wireframe: true});

    // let cubeBig = new THREE.Mesh(geometryCubeBig, materialCubeBig);
    // scene.add(cubeBig);

    // cubeBig.position.set(-2,0);


    // let geometryCubeMid = new THREE.PlaneGeometry(2,2,12,12);
    // let materialCubeMid = new THREE.MeshNormalMaterial();

    // let cubeMid = new THREE.Mesh(geometryCubeMid, materialCubeMid);
    // scene.add(cubeMid);

    // cubeMid.position.set(1,0);



    // let geometryCubeSmall = new THREE.PlaneGeometry(1,1,12,12);
    // let materialCubeSmall = new THREE.MeshNormalMaterial({wireframe: true});

    // let cubeSmall = new THREE.Mesh(geometryCubeSmall, materialCubeSmall);
    // scene.add(cubeSmall);

    // cubeSmall.position.set(3,0);


    // rendering();


}

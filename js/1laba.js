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
    renderer.setClearColor(0x000000);

    let scene = new THREE.Scene();

    let camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 10);

    let rendering = function() {
        renderer.render(scene, camera);
    };

    let light = new THREE.AmbientLight(0x404040);
    scene.add(light);

    

    let geometry = new THREE.PlaneGeometry(20,20,12,12);

    let material = new THREE.MeshBasicMaterial({color: 0xffffff});

    let mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    
    //кубы
    let geometryCubeBig = new THREE.PlaneGeometry(3,3,5,5);
    let materialCubeBig = new THREE.MeshNormalMaterial({wireframe: true});

    let cubeBig = new THREE.Mesh(geometryCubeBig, materialCubeBig);
    scene.add(cubeBig);

    cubeBig.position.set(-2,0);


    let geometryCubeMid = new THREE.PlaneGeometry(2,2,12,12);
    let materialCubeMid = new THREE.MeshNormalMaterial();

    let cubeMid = new THREE.Mesh(geometryCubeMid, materialCubeMid);
    scene.add(cubeMid);

    cubeMid.position.set(1,0);



    let geometryCubeSmall = new THREE.PlaneGeometry(1,1,12,12);
    let materialCubeSmall = new THREE.MeshNormalMaterial({wireframe: true});

    let cubeSmall = new THREE.Mesh(geometryCubeSmall, materialCubeSmall);
    scene.add(cubeSmall);

    cubeSmall.position.set(3,0);


    rendering();

    

    rendering();
}


    // let geometry = new THREE.PlaneGeometry(5,5,12,12);

    // let material = new THREE.MeshBasicMaterial({color: 0x00ff00, wireframe: true});

    // let mesh = new THREE.Mesh(geometry, material);
    // scene.add(mesh);



    // //куб
    // let geometryCube = new THREE.PlaneGeometry(5,5,12,12);
    // let materialCube = new THREE.MeshNormalMaterial();

    // let meshCube = new THREE.Mesh(geometryCube, materialCube);
    // scene.add(meshCube);

    // meshCube.position.x = 1;
    // meshCube.position.y = 1;


    // rendering();


    // Три тора

        // радиус трубы, радиус отверстия, сегменты, грани
    // let geometryTorus = new THREE.TorusGeometry(1,0.1,16,100);
    // let materialTorus = new THREE.MeshStandardMaterial({color: 0x00ff00});

    // let torus1 = new THREE.Mesh(geometryTorus, materialTorus);
    // scene.add(torus1);

    // let torus2 = new THREE.Mesh(geometryTorus, materialTorus);
    // torus2.position.set(2.3, 0, 0);
    // scene.add(torus2);

    // let torus3 = new THREE.Mesh(geometryTorus, materialTorus);
    // torus3.position.set(-2.3, 0, 0);
    // scene.add(torus3);

    // let lowTorus1 = new THREE.Mesh(geometryTorus, materialTorus);
    // lowTorus1.position.set(-1.15, -1.2, 0);
    // scene.add(lowTorus1);



    // let geometryLowTorus = new THREE.TorusGeometry(0.1,1,16,100);
    // let materialLowTorus = new THREE.MeshStandardMaterial({color: 0x00ff00});

    // let lowTorus2 = new THREE.Mesh(geometryLowTorus, materialLowTorus);
    // lowTorus2.position.set(1.15, -1.2, 0);
    // scene.add(lowTorus2);

    
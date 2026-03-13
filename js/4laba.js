import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';

let modelAlien = null;
let startMoving = false;
window.onload = function() {
    let scene = new THREE.Scene();
    scene.rotation.x = 4.75;
    scene.rotation.z = Math.PI;

    let camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 100000);
    camera.position.set(5000, 5, 3);

    let render = new THREE.WebGLRenderer({antialias: true});
    render.setSize(window.innerWidth, window.innerHeight);
    render.setClearColor(0xFFFFFF);
    this.document.body.appendChild(render.domElement);

    let controls = new OrbitControls(camera, render.domElement);
    controls.minPolarAngle = Math.PI / 2.7;
    controls.maxPolarAngle = Math.PI / 2.15;

    let light = 0;
    light = new THREE.DirectionalLight(0xFFFFFF);
    light.position.set(-1,-1,-1);
    scene.add(light);

    light = new THREE.DirectionalLight(0x111111);
    light.position.set(0,-1,1);
    scene.add(light);

    light = new THREE.DirectionalLight(0xFFFFFF);
    light.position.set(0,1,1);
    scene.add(light);

    light = new THREE.DirectionalLight(0x222222);
    light.position.set(1,0,1);
    scene.add(light);

    light = new THREE.DirectionalLight(0x222222);
    light.position.set(-1,0,1);
    scene.add(light);


    let manager = new THREE.LoadingManager();
    let loader = new THREE.ImageLoader(manager);

    init();
    function init() {

    }

    let myTextureLoader = new THREE.TextureLoader();
    let myTexture = myTextureLoader.load('../img/Images.jpg' , function (imgTexture) {
        imgTexture.image = img;
        imgTexture.needsUpdate = true;
        imgTexture.wrapS = THREE.MirroredRepeatWrapping;
        imgTexture.wrapT = THREE.MirroredRepeatWrapping;
        imgTexture.repeat.set(1,1);
        imgTexture.anisotropy = 12;
    });

    let objLoader = new OBJLoader();
    objLoader.load('../model/Alien.obj', function (object) {
        modelAlien = object;
        modelAlien.rotation.x = Math.PI / 2;
        modelAlien.rotation.y = Math.PI / 1.5;
        modelAlien.scale.set(1000, 1000, 1000); 
        scene.add(modelAlien);
        console.log(modelAlien, "Alien");

        object.traverse( function (child) {
            if (child instanceof THREE.Mesh) {
                child.material = new THREE.MeshStandardMaterial({
                    map: myTexture
                });
            }
        });
    });






    const clock = new THREE.Clock();

    let rendering = function() {
        requestAnimationFrame(rendering);
        
        const delta = clock.getDelta();

        if (startMoving && modelAlien) {
            let speedX = 1.5;
            let targetX = 4500;

            let targetY = 5000;
            let speedY

            //движение модели

            modelAlien.position.x += (targetX - modelAlien.position.x) * (speedX * delta);
            modelAlien.rotation.y += (targetY - modelAlien.position.x) * (speedY * delta);

        }
            controls.update();
            render.render(scene, camera);

    };

    rendering();



    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.style.opacity = '0'; 
            
            setTimeout(() => {
                loader.style.display = 'none';
                startMoving = true;
            }, 500);
        }
    }, 2000);
}
import './style.css'

import * as THREE from "three"
import { ARButton } from "three/addons/webxr/ARButton.js"
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

let camera, scene, renderer;
let loader;
let model;

init();
animate();

function init() {
    const container = document.createElement('div');
    document.body.appendChild(container);
    
    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.01, 60);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    

    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.xr.enabled = true; // Не забуваємо про цей рядок коду.
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 2.5;

    
    container.appendChild(renderer.domElement);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 15);
    directionalLight.position.set(10,10,10);
    scene.add(directionalLight);

    const tdirectionalLight = new THREE.DirectionalLight(0xffffff, 10);
    tdirectionalLight.position.set(0,0,-50);
    scene.add(tdirectionalLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 8);
    scene.add(ambientLight);

    const hemi = new THREE.HemisphereLight(0xffffff, 0xbbbbff, 10);
    scene.add(hemi);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    // Додаємо GLTF модель на сцену
    const modelUrl = 'https://raw.githubusercontent.com/vds7182/VR/refs/heads/master/scene.gltf';

    // Створюємо завантажувач
    loader = new GLTFLoader();
    
	loader.load(
        modelUrl,
        function (gltf) {
            model = gltf.scene;
            model.position.z = -50;
            model.position.y=-10
            scene.add(model);

            // Створюємо матеріал для моделі (якщо потрібно)
            const goldMaterial = new THREE.MeshStandardMaterial({
                color: 0xffd700, // Золотий колір
                metalness: 1,
                roughness: 0.1,
            });
            
            // Змінюємо модель (якщо потрібно)
            model.traverse((child) => {
                if (child.isMesh) {
                    child.material = goldMaterial;
                    
                    child.material.envMapIntensity = 100;
                    child.material.needsUpdate = true;

                    child.material.side = THREE.DoubleSide;
                }

            });

            console.log("Model added to scene");
        },

        function (xhr) {
            // console.log((xhr.loaded / xhr.total * 100) + '% loaded' );
        },

        function (error) {
            console.error(error);
        }
    );

    document.body.appendChild(ARButton.createButton(renderer));

    window.addEventListener('resize', onWindowResize, false);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    renderer.setAnimationLoop(render);
}

function render() {
    rotateModel();
    renderer.render(scene, camera);
}
    
let degrees = 0; // кут для оберту нашої моделі
    
function rotateModel() {
    if (model !== undefined) {
        // допустима межа градусів - від 0 до 360
        // Після 360 three.js сприйматиме 360 як 0, 361 як 1, 362 як 2 і так далі
        degrees = degrees + 0.8; 
        model.rotation.y = THREE.MathUtils.degToRad(degrees); // тут перетворюємо градуси у радіани
    } 
}
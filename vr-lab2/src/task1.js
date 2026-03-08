import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import * as THREE from 'three';
import { ARButton } from 'three/examples/jsm/webxr/ARButton.js';

let camera,scene,renderer
const w=window.innerWidth
const h=window.innerHeight


scene=new THREE.Scene();
camera=new THREE.PerspectiveCamera(70,window.innerWidth/window.innerHeight,0.1,1000);
camera.position.z=2
renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
renderer.setSize(w,h)
renderer.xr.enabled = true;
document.body.appendChild(renderer.domElement)
document.body.appendChild(ARButton.createButton(renderer));
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;  
controls.dampingFactor = 0.05;
controls.enableZoom = true;
controls.enablePan = true;
const sphere=new THREE.SphereGeometry(0.5,20,10)
const mat= new THREE.MeshStandardMaterial({color:0xCCC8C4,flatShading:true})
const mesh = new THREE.Mesh(sphere,mat)
mesh.position.set(-1.7, 0, -1.5); 
scene.add(mesh)
const length = 0.5, width = 0.5;

const shape = new THREE.Shape();
shape.moveTo(0,0);
shape.lineTo(0,width);
shape.lineTo(length,width);
shape.lineTo(length,0);
shape.lineTo(0,0);

const ex = new THREE.ExtrudeGeometry(shape, {
  depth: 0.5,
  bevelEnabled: false
});
ex.center()
const ex_mat = new THREE.MeshPhysicalMaterial({ color:0x961A87,flatShading: true });

const ex_mesh = new THREE.Mesh(ex, ex_mat);

mesh.position.set(-1.7, 0, -1.5);
ex_mesh.position.set(0.6, 0, -1.5);


scene.add(ex_mesh)

const directionalLight = new THREE.DirectionalLight(0xffffff, 4); 
directionalLight.position.set(3, 3, 3);
scene.add(directionalLight);
const capsule = new THREE.CapsuleGeometry(0.3, 0.5, 8, 16);
const capsule_mat= new THREE.MeshNormalMaterial({color:0xB87C3D,flatShading:true})
const capsule_mesh = new THREE.Mesh(capsule,capsule_mat)
capsule_mesh.position.set(-0.3,0,-1.5)
scene.add(capsule_mesh)
renderer.setAnimationLoop(function (t) {

  mesh.rotation.x = t * 0.0001;

  capsule_mesh.rotation.z = t * 0.0005;
  capsule_mesh.rotation.y = t * 0.0005;
  capsule_mesh.rotation.x = t * 0.0005;

  ex_mesh.rotation.y = t * 0.0001;

  renderer.render(scene, camera);

});
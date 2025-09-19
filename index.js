import * as THREE from "three";
import { OrbitControls } from 'jsm/controls/OrbitControls.js';


// Scene
const scene = new THREE.Scene();

// loader
const textureLoader = new THREE.TextureLoader();

// texture 
const texture = textureLoader.load("./textures/photos/images.jpg");
// texture.repeat.set(2,2); // Repeat the texture
// texture.wrapS = THREE.RepeatWrapping; // Repeat the texture horizontally
// texture.wrapT = THREE.RepeatWrapping; // Repeat the texture vertically

// Mesh Object
const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
const cubeMaterial = new THREE.MeshBasicMaterial({
   color: new THREE.Color("limegreen"), // Set the color to green
   map: texture, // Apply the texture to the material
  //  wireframe: false, 
  //  transparent: false,
  //  opacity: 0.5,
  //  side: THREE.DoubleSide, 
  });
const cubeMesh = new THREE.Mesh(cubeGeometry, cubeMaterial);
cubeMesh.position.set(0, 0, 0);
cubeMesh.scale.setScalar(1); // Scale the cube along the Y-axis

const cubeMesh2 = new THREE.Mesh(cubeGeometry, cubeMaterial);
cubeMesh2.position.set(2, 0, 0);
cubeMesh2.material = new THREE.MeshLambertMaterial({ color: "blue" , map: texture}); 
const cubeMesh3 = new THREE.Mesh(cubeGeometry, cubeMaterial);
cubeMesh3.position.set(-2, 0, 0);
cubeMesh3.material = new THREE.MeshStandardMaterial({ color: "red" , map: texture}); 
cubeMesh3.material.shininess = 100; // Set the shininess of the material

const sphereGeometry = new THREE.SphereGeometry(0.5, 32, 32);
const sphereMaterial = new THREE.MeshPhongMaterial({ color: "orange" , map: texture});
const sphereMesh = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphereMesh.position.set(0, 2, 0);
scene.add(sphereMesh);

const sphereMesh2 = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphereMesh2.position.set(0, 2, 2);
sphereMesh.add(sphereMesh2);

const sphereMesh3 = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphereMesh3.position.set(2, 2, 0);
sphereMesh.add(sphereMesh3);

const torusKnotGeometry = new THREE.TorusKnotGeometry(0.5, 0.2, 100, 16);
const torusKnotMaterial = new THREE.MeshPhongMaterial();
torusKnotMaterial.shininess = 90;
const torusKnotMesh = new THREE.Mesh(torusKnotGeometry, torusKnotMaterial);
torusKnotMesh.position.set(0, -2, 0);
scene.add(torusKnotMesh);


// fog
// const fog = new THREE.Fog(0xffff, 1, 10); 
// scene.fog = fog;
// scene.background = new THREE.Color(0xffff); // Set the background color to black

// group
// const group = new THREE.Group();
// group.add(cubeMesh).add(cubeMesh2).add(cubeMesh3);;
// scene.add(group);

// group.position.set(0, 0, 0); // Position the group at the origin
// group.scale.set(1, 1, 1); // Scale the group along the Y-axis

scene.add(cubeMesh).add(cubeMesh2).add(cubeMesh3);

// Light
const light = new THREE.AmbientLight(0xffffff, 0.1); // Soft white light
scene.add(light);

const pointLight = new THREE.PointLight(0xffffff, 100); 
pointLight.position.set(5, 5, 5); 
scene.add(pointLight);

// Helper
const axesHelper = new THREE.AxesHelper(5);
cubeMesh.add(axesHelper);
const gridHelper = new THREE.GridHelper(10, 10);
scene.add(gridHelper);

// Camera
const camera = new THREE.PerspectiveCamera(
  75, 
  window.innerWidth/window.innerHeight, 
  0.1, 
  500);
camera.position.z = 5;
console.log(camera.position.distanceTo(cubeMesh.position));

// initialize the renderer
const canvas = document.querySelector("canvas.threejs");
const renderer = new THREE.WebGLRenderer({ 
  canvas: canvas, 
  antialias: true 
});

// initialize the controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.autoRotate = false;
controls.enablePan = false; 

// resize function
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}); 

// initializa the clock
const clock = new THREE.Clock();
let previousTime = 0;

// render the scene
renderer.setSize(window.innerWidth, window.innerHeight);
const renderloop = () => {
  // texture.offset.x += 0.01; // Move the texture horizontally
  const currentTime = clock.getElapsedTime();
  const delta = currentTime - previousTime;
  previousTime = currentTime;

  scene.children.forEach((child) => {
    if (child instanceof THREE.Mesh) {
      child.rotation.y += THREE.MathUtils.degToRad(1) * delta * 10;
    }
  });

  // cubeMesh.scale.x += Math.sin(currentTime) * 0.01 ;

  // cubeMesh.rotation.y += THREE.MathUtils.degToRad(1) * delta * 10;

  
  controls.update();
  renderer.render(scene, camera);
  window.requestAnimationFrame(renderloop);
}
renderloop();

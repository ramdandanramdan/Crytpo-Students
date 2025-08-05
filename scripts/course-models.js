import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.158.0/examples/jsm/loaders/GLTFLoader.js";

const canvas = document.getElementById("courseCanvas");
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
camera.position.z = 4;

const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true,
});
renderer.setSize(160, 160);
renderer.setPixelRatio(window.devicePixelRatio);

// Lighting
const light = new THREE.DirectionalLight(0xffffff, 1.5);
light.position.set(5, 5, 5);
scene.add(light, new THREE.AmbientLight(0xffffff, 0.4), light);

// Loader
const loader = new GLTFLoader();

let bitcoinModel = null;
let phoenixModel = null;

// === Load bitcoin.glb ===
loader.load(
  "img/bitcoin.glb",
  (gltf) => {
    bitcoinModel = gltf.scene;
    bitcoinModel.scale.set(2.2, 2.2, 2.2);
    scene.add(bitcoinModel);
  },
  undefined,
  (err) => {
    console.error("❌ Gagal memuat bitcoin.glb:", err);
  }
);

// === Load phoenix_bird.glb ===
loader.load(
  "img/phoenix_bird.glb",
  (gltf) => {
    phoenixModel = gltf.scene;
    phoenixModel.scale.set(1, 1, 1);
    phoenixModel.position.set(0.6, -0.5, 0);
    phoenixModel.rotation.x = 0.3;
    scene.add(phoenixModel);
  },
  undefined,
  (err) => {
    console.error("❌ Gagal memuat phoenix_bird.glb:", err);
  }
);

// Scroll Effect Bitcoin
function updateModelOnScroll() {
  const scrollY = window.scrollY || window.pageYOffset;
  if (bitcoinModel) {
    bitcoinModel.position.y = -scrollY * 0.005;
    bitcoinModel.position.z = 5 - scrollY * 0.01;
    bitcoinModel.rotation.y += 0.01;
  }
}

// Animate
function animate() {
  requestAnimationFrame(animate);
  updateModelOnScroll();
  if (phoenixModel) phoenixModel.rotation.y += 0.005;
  renderer.render(scene, camera);
}
animate();

const canvas = document.getElementById("courseCanvas");
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
camera.position.z = 4;

const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  alpha: true,
  antialias: true,
});
renderer.setSize(160, 160);
renderer.setPixelRatio(window.devicePixelRatio);

// Lighting
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
directionalLight.position.set(5, 5, 5);
scene.add(directionalLight);
scene.add(new THREE.AmbientLight(0xffffff, 0.4));

// Loader
const loader = new THREE.GLTFLoader();
let bitcoinModel = null;
let phoenixModel = null;

// Load Bitcoin
loader.load(
  "img/bitcoin.glb",
  function (gltf) {
    bitcoinModel = gltf.scene;
    bitcoinModel.scale.set(2.2, 2.2, 2.2);
    scene.add(bitcoinModel);
  },
  undefined,
  function (err) {
    console.error("❌ Gagal memuat bitcoin.glb:", err);
  }
);

// Load Phoenix
loader.load(
  "img/phoenix_bird.glb",
  function (gltf) {
    phoenixModel = gltf.scene;
    phoenixModel.scale.set(1, 1, 1);
    phoenixModel.position.set(0.6, -0.5, 0);
    phoenixModel.rotation.x = 0.3;
    scene.add(phoenixModel);
  },
  undefined,
  function (err) {
    console.error("❌ Gagal memuat phoenix_bird.glb:", err);
  }
);

// Scroll effect
function updateModelOnScroll() {
  const scrollY = window.scrollY || window.pageYOffset;
  if (bitcoinModel) {
    bitcoinModel.position.y = -scrollY * 0.005;
    bitcoinModel.position.z = 5 - scrollY * 0.01;
    bitcoinModel.rotation.y += 0.01;
  }
}

// Animation
function animate() {
  requestAnimationFrame(animate);
  updateModelOnScroll();
  if (phoenixModel) phoenixModel.rotation.y += 0.005;
  renderer.render(scene, camera);
}

animate();

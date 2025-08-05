const canvas = document.getElementById("courseCanvas");
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
camera.position.z = 3;

const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  alpha: true,
  antialias: true,
});
renderer.setSize(canvas.clientWidth, canvas.clientHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Lighting
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
directionalLight.position.set(5, 5, 5);
scene.add(directionalLight);
scene.add(new THREE.AmbientLight(0xffffff, 0.3));

// Loader
const loader = new THREE.GLTFLoader();
let phoenixModel = null;

loader.load(
  "img/phoenix_bird.glb",
  function (gltf) {
    phoenixModel = gltf.scene;
    phoenixModel.scale.set(2.5, 2.5, 2.5); // PERBESAR
    phoenixModel.position.set(0, 0, 0); // TENGAH
    phoenixModel.rotation.x = 0.2;
    scene.add(phoenixModel);
    animate();
  },
  undefined,
  function (err) {
    console.error("❌ Gagal memuat phoenix_bird.glb:", err);
  }
);

// Loop animasi
function animate() {
  requestAnimationFrame(animate);
  if (phoenixModel) {
    phoenixModel.rotation.y += 0.01;
    phoenixModel.rotation.x += 0.003;
  }
  renderer.render(scene, camera);
}

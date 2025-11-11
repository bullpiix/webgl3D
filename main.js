const contenedor = document.getElementById('contenedor');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, contenedor.clientWidth / contenedor.clientHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(contenedor.clientWidth, contenedor.clientHeight);
contenedor.appendChild(renderer.domElement);

const loader = new THREE.TextureLoader();
const texture = loader.load('https://threejs.org/examples/textures/crate.gif');
const cube = new THREE.Mesh(
new THREE.BoxGeometry(),
new THREE.MeshBasicMaterial({ map: texture })
);
scene.add(cube);
camera.position.z = 2;

function animate() {
requestAnimationFrame(animate);
cube.rotation.x += 0.02;
cube.rotation.y += 0.02;
renderer.render(scene, camera);
}
animate();

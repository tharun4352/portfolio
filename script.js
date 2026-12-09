
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

// ======================================
// 1. PAGE LOADER
// ======================================

window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader")?.classList.add("hide");
  }, 1600);
});

document.getElementById("year").textContent =
  new Date().getFullYear();


// ======================================
// 2. TYPING ANIMATION
// ======================================

const roles = [
  "AI Engineer",
  "Machine Learning Developer",
  "Python Developer",
  "Generative AI Enthusiast",
  "Data Science Explorer"
];

const typingElement = document.getElementById("typing");

let role = 0;
let character = 0;
let deleting = false;

function typeAnimation() {
  const current = roles[role];

  typingElement.textContent =
    current.substring(0, character);

  if (!deleting) {
    character++;

    if (character > current.length) {
      deleting = true;
      setTimeout(typeAnimation, 1300);
      return;
    }
  } else {
    character--;

    if (character < 0) {
      character = 0;
      deleting = false;
      role = (role + 1) % roles.length;
    }
  }

  setTimeout(typeAnimation, deleting ? 38 : 85);
}

typeAnimation();


// ======================================
// 3. THREE.JS 3D AI SPHERE
// ======================================

const container = document.getElementById("three-container");

try {
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / container.clientHeight,
    0.1,
    100
  );

  camera.position.z = 5.5;

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
  });

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
  );

  renderer.setSize(
    container.clientWidth,
    container.clientHeight
  );

  renderer.setClearColor(0x000000, 0);

  container.appendChild(renderer.domElement);

  const mainGroup = new THREE.Group();
  scene.add(mainGroup);

  // Main neural sphere

  const sphereGeometry =
    new THREE.IcosahedronGeometry(1.45, 2);

  const sphereMaterial =
    new THREE.MeshBasicMaterial({
      color: 0x4ddfff,
      wireframe: true,
      transparent: true,
      opacity: 0.58
    });

  const sphere = new THREE.Mesh(
    sphereGeometry,
    sphereMaterial
  );

  mainGroup.add(sphere);

  // Inner core

  const coreGeometry =
    new THREE.IcosahedronGeometry(0.9, 2);

  const coreMaterial =
    new THREE.MeshBasicMaterial({
      color: 0x815bff,
      wireframe: true,
      transparent: true,
      opacity: 0.2
    });

  const core = new THREE.Mesh(
    coreGeometry,
    coreMaterial
  );

  mainGroup.add(core);

  // Outer sphere

  const outerGeometry =
    new THREE.IcosahedronGeometry(1.8, 1);

  const outerMaterial =
    new THREE.MeshBasicMaterial({
      color: 0x9b79ff,
      wireframe: true,
      transparent: true,
      opacity: 0.12
    });

  const outer = new THREE.Mesh(
    outerGeometry,
    outerMaterial
  );

  mainGroup.add(outer);

  // Floating network particles

  const particleCount = 420;

  const positions =
    new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    const radius = 1.5 + Math.random() * 1.3;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i * 3] =
      radius * Math.sin(phi) * Math.cos(theta);

    positions[i * 3 + 1] =
      radius * Math.sin(phi) * Math.sin(theta);

    positions[i * 3 + 2] =
      radius * Math.cos(phi);
  }

  const particleGeometry = new THREE.BufferGeometry();

  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  const particleMaterial =
    new THREE.PointsMaterial({
      color: 0x70dfff,
      size: 0.025,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    });

  const particles = new THREE.Points(
    particleGeometry,
    particleMaterial
  );

  mainGroup.add(particles);

  // Orbital rings

  function createRing(radius, color, rotation) {
    const geometry = new THREE.TorusGeometry(
      radius,
      0.008,
      8,
      150
    );

    const material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.45
    });

    const ring = new THREE.Mesh(
      geometry,
      material
    );

    ring.rotation.set(
      rotation[0],
      rotation[1],
      rotation[2]
    );

    mainGroup.add(ring);

    return ring;
  }

  const ring1 = createRing(
    2.0, 0x4ddfff, [1.1, 0.4, 0.5]
  );

  const ring2 = createRing(
    2.15, 0x9b79ff, [0.3, 1.1, 0.7]
  );

  const ring3 = createRing(
    1.95, 0xe58cff, [1.5, 0.2, 0.2]
  );

  // Mouse interaction

  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener("mousemove", event => {
    mouseX =
      (event.clientX / window.innerWidth - 0.5) * 0.6;

    mouseY =
      (event.clientY / window.innerHeight - 0.5) * 0.6;
  });

  // 3D animation

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    sphere.rotation.y += 0.0025;
    sphere.rotation.x += 0.001;

    core.rotation.y -= 0.002;
    core.rotation.x += 0.001;

    outer.rotation.y -= 0.001;

    particles.rotation.y += 0.0015;

    ring1.rotation.z += 0.002;
    ring2.rotation.x += 0.0015;
    ring3.rotation.y -= 0.001;

    mainGroup.rotation.y +=
      (mouseX - mainGroup.rotation.y) * 0.025;

    mainGroup.rotation.x +=
      (-mouseY - mainGroup.rotation.x) * 0.025;

    mainGroup.position.y =
      Math.sin(elapsed * 0.8) * 0.08;

    renderer.render(scene, camera);
  }

  animate();

  // Responsive 3D canvas

  const resizeObserver = new ResizeObserver(() => {
    const width = container.clientWidth;
    const height = container.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
  });

  resizeObserver.observe(container);

} catch (error) {
  console.error("3D scene could not initialize:", error);
}


// ======================================
// 4. ANIMATED STAR BACKGROUND
// ======================================

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];
let width;
let height;

function setupStars() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;

  const count = Math.min(
    Math.floor(width * height / 7000),
    170
  );

  stars = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.5 + 0.3,
    speed: Math.random() * 0.25 + 0.05,
    alpha: Math.random() * 0.7 + 0.2
  }));
}

function drawStars() {
  ctx.clearRect(0, 0, width, height);

  stars.forEach(star => {
    star.y -= star.speed;

    if (star.y < 0) {
      star.y = height;
      star.x = Math.random() * width;
    }

    ctx.beginPath();

    ctx.arc(
      star.x,
      star.y,
      star.radius,
      0,
      Math.PI * 2
    );

    ctx.fillStyle =
      `rgba(110,190,255,${star.alpha})`;

    ctx.fill();
  });

  requestAnimationFrame(drawStars);
}

setupStars();
drawStars();

window.addEventListener("resize", setupStars);


// ======================================
// 5. MOBILE NAVIGATION
// ======================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  menuBtn.textContent =
    navLinks.classList.contains("open") ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.textContent = "☰";
  });
});


// ======================================
// 6. SCROLL REVEAL ANIMATIONS
// ======================================

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});


// ======================================
// 7. CUSTOM MOUSE GLOW
// ======================================

const cursorGlow =
  document.querySelector(".cursor-glow");

if (window.matchMedia("(pointer: fine)").matches) {

  window.addEventListener("mousemove", event => {
    cursorGlow.style.left =
      event.clientX + "px";

    cursorGlow.style.top =
      event.clientY + "px";
  });

} else {
  cursorGlow.style.display = "none";
}

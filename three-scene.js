// Three.js Scene Setup and 3D Animations

// Hero 3D Scene
function initHeroScene() {
    const container = document.getElementById('hero-canvas');
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xFF6B6B, 2, 100);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x4ECDC4, 2, 100);
    pointLight2.position.set(-10, -10, 10);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0xFFE66D, 1.5, 100);
    pointLight3.position.set(0, 10, -10);
    scene.add(pointLight3);

    // Create 3D Paint Can
    const canGroup = new THREE.Group();

    // Can body (cylinder)
    const bodyGeometry = new THREE.CylinderGeometry(1.5, 1.5, 3, 32);
    const bodyMaterial = new THREE.MeshStandardMaterial({
        color: 0xFF6B6B,
        metalness: 0.7,
        roughness: 0.3,
        emissive: 0xFF6B6B,
        emissiveIntensity: 0.2
    });
    const canBody = new THREE.Mesh(bodyGeometry, bodyMaterial);
    canGroup.add(canBody);

    // Can lid (cylinder)
    const lidGeometry = new THREE.CylinderGeometry(1.6, 1.6, 0.3, 32);
    const lidMaterial = new THREE.MeshStandardMaterial({
        color: 0xCCCCCC,
        metalness: 0.9,
        roughness: 0.1
    });
    const canLid = new THREE.Mesh(lidGeometry, lidMaterial);
    canLid.position.y = 1.65;
    canGroup.add(canLid);

    // Can handle
    const handleGeometry = new THREE.TorusGeometry(0.8, 0.1, 16, 32, Math.PI);
    const handleMaterial = new THREE.MeshStandardMaterial({
        color: 0xCCCCCC,
        metalness: 0.9,
        roughness: 0.1
    });
    const canHandle = new THREE.Mesh(handleGeometry, handleMaterial);
    canHandle.position.y = 1.5;
    canHandle.rotation.x = Math.PI / 2;
    canGroup.add(canHandle);

    scene.add(canGroup);
    camera.position.z = 8;

    // Particles System
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;
    const posArray = new Float32Array(particlesCount * 3);
    const colorsArray = new Float32Array(particlesCount * 3);

    const colors = [
        { r: 1, g: 0.42, b: 0.42 },    // #FF6B6B
        { r: 0.31, g: 0.8, b: 0.77 },  // #4ECDC4
        { r: 1, g: 0.9, b: 0.43 },     // #FFE66D
        { r: 0.58, g: 0.88, b: 0.83 }  // #95E1D3
    ];

    for (let i = 0; i < particlesCount * 3; i += 3) {
        posArray[i] = (Math.random() - 0.5) * 50;
        posArray[i + 1] = (Math.random() - 0.5) * 50;
        posArray[i + 2] = (Math.random() - 0.5) * 50;

        const color = colors[Math.floor(Math.random() * colors.length)];
        colorsArray[i] = color.r;
        colorsArray[i + 1] = color.g;
        colorsArray[i + 2] = color.b;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorsArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.15,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    });

    // Animation loop
    let time = 0;
    function animate() {
        requestAnimationFrame(animate);
        time += 0.01;

        // Rotate paint can
        canGroup.rotation.y += 0.005;
        canGroup.rotation.x = Math.sin(time * 0.5) * 0.1;
        canGroup.position.y = Math.sin(time) * 0.3;

        // Animate particles
        particlesMesh.rotation.y += 0.001;
        particlesMesh.rotation.x += 0.0005;

        // Mouse parallax effect
        canGroup.rotation.y += mouseX * 0.01;
        canGroup.rotation.x += mouseY * 0.01;

        // Animate lights
        pointLight1.position.x = Math.sin(time) * 10;
        pointLight1.position.z = Math.cos(time) * 10;
        
        pointLight2.position.x = Math.cos(time * 0.7) * 10;
        pointLight2.position.z = Math.sin(time * 0.7) * 10;

        renderer.render(scene, camera);
    }

    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}

// Room Visualizer 3D Scene
function initRoomScene() {
    const container = document.getElementById('room-canvas');
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a1a2e);
    
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 10, 5);
    scene.add(directionalLight);

    // Create room
    const roomGroup = new THREE.Group();

    // Floor
    const floorGeometry = new THREE.PlaneGeometry(20, 20);
    const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0x8B7355,
        roughness: 0.8
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -5;
    roomGroup.add(floor);

    // Back wall (the one we'll paint)
    const wallGeometry = new THREE.PlaneGeometry(20, 10);
    const wallMaterial = new THREE.MeshStandardMaterial({
        color: 0xFF6B6B,
        roughness: 0.7
    });
    const backWall = new THREE.Mesh(wallGeometry, wallMaterial);
    backWall.position.z = -10;
    roomGroup.add(backWall);

    // Left wall
    const leftWallGeometry = new THREE.PlaneGeometry(20, 10);
    const leftWallMaterial = new THREE.MeshStandardMaterial({
        color: 0xE8E8E8,
        roughness: 0.7
    });
    const leftWall = new THREE.Mesh(leftWallGeometry, leftWallMaterial);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.x = -10;
    roomGroup.add(leftWall);

    // Right wall
    const rightWall = new THREE.Mesh(leftWallGeometry, leftWallMaterial.clone());
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.x = 10;
    roomGroup.add(rightWall);

    // Ceiling
    const ceilingGeometry = new THREE.PlaneGeometry(20, 20);
    const ceilingMaterial = new THREE.MeshStandardMaterial({
        color: 0xFFFFFF,
        roughness: 0.9
    });
    const ceiling = new THREE.Mesh(ceilingGeometry, ceilingMaterial);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 5;
    roomGroup.add(ceiling);

    // Add some furniture for context
    // Sofa
    const sofaGeometry = new THREE.BoxGeometry(6, 2, 2);
    const sofaMaterial = new THREE.MeshStandardMaterial({
        color: 0x4A4A4A,
        roughness: 0.8
    });
    const sofa = new THREE.Mesh(sofaGeometry, sofaMaterial);
    sofa.position.set(0, -3, -7);
    roomGroup.add(sofa);

    // Coffee table
    const tableGeometry = new THREE.BoxGeometry(3, 0.3, 2);
    const tableMaterial = new THREE.MeshStandardMaterial({
        color: 0x8B4513,
        roughness: 0.5,
        metalness: 0.2
    });
    const table = new THREE.Mesh(tableGeometry, tableMaterial);
    table.position.set(0, -4, -4);
    roomGroup.add(table);

    // Lamp
    const lampStandGeometry = new THREE.CylinderGeometry(0.1, 0.1, 3, 16);
    const lampStandMaterial = new THREE.MeshStandardMaterial({
        color: 0x333333,
        metalness: 0.8,
        roughness: 0.2
    });
    const lampStand = new THREE.Mesh(lampStandGeometry, lampStandMaterial);
    lampStand.position.set(5, -2.5, -8);
    roomGroup.add(lampStand);

    const lampShadeGeometry = new THREE.ConeGeometry(1, 1.5, 16);
    const lampShadeMaterial = new THREE.MeshStandardMaterial({
        color: 0xFFE66D,
        emissive: 0xFFE66D,
        emissiveIntensity: 0.3
    });
    const lampShade = new THREE.Mesh(lampShadeGeometry, lampShadeMaterial);
    lampShade.position.set(5, -0.5, -8);
    roomGroup.add(lampShade);

    scene.add(roomGroup);
    camera.position.set(0, 0, 5);

    // Store reference to wall material for color changes
    window.roomWallMaterial = wallMaterial;

    // Animation
    let autoRotate = true;
    let rotationSpeed = 0.002;

    function animate() {
        requestAnimationFrame(animate);

        if (autoRotate) {
            roomGroup.rotation.y += rotationSpeed;
        }

        renderer.render(scene, camera);
    }

    animate();

    // Mouse drag to rotate
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    container.addEventListener('mousedown', (e) => {
        isDragging = true;
        autoRotate = false;
    });

    container.addEventListener('mousemove', (e) => {
        if (isDragging) {
            const deltaX = e.offsetX - previousMousePosition.x;
            const deltaY = e.offsetY - previousMousePosition.y;

            roomGroup.rotation.y += deltaX * 0.01;
            roomGroup.rotation.x += deltaY * 0.01;

            // Limit vertical rotation
            roomGroup.rotation.x = Math.max(-Math.PI / 4, Math.min(Math.PI / 4, roomGroup.rotation.x));
        }

        previousMousePosition = {
            x: e.offsetX,
            y: e.offsetY
        };
    });

    container.addEventListener('mouseup', () => {
        isDragging = false;
    });

    container.addEventListener('mouseleave', () => {
        isDragging = false;
    });

    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}

// About Section 3D Scene
function initAboutScene() {
    const container = document.getElementById('about-canvas');
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xFF6B6B, 2, 100);
    pointLight.position.set(0, 5, 5);
    scene.add(pointLight);

    // Create multiple paint cans in a circle
    const cansGroup = new THREE.Group();
    const colors = [0xFF6B6B, 0x4ECDC4, 0xFFE66D, 0x95E1D3, 0xF8B195];
    const numCans = 5;
    const radius = 4;

    for (let i = 0; i < numCans; i++) {
        const angle = (i / numCans) * Math.PI * 2;
        const canGroup = new THREE.Group();

        // Can body
        const bodyGeometry = new THREE.CylinderGeometry(0.8, 0.8, 1.5, 32);
        const bodyMaterial = new THREE.MeshStandardMaterial({
            color: colors[i],
            metalness: 0.6,
            roughness: 0.4,
            emissive: colors[i],
            emissiveIntensity: 0.2
        });
        const canBody = new THREE.Mesh(bodyGeometry, bodyMaterial);
        canGroup.add(canBody);

        // Can lid
        const lidGeometry = new THREE.CylinderGeometry(0.85, 0.85, 0.2, 32);
        const lidMaterial = new THREE.MeshStandardMaterial({
            color: 0xCCCCCC,
            metalness: 0.9,
            roughness: 0.1
        });
        const canLid = new THREE.Mesh(lidGeometry, lidMaterial);
        canLid.position.y = 0.85;
        canGroup.add(canLid);

        canGroup.position.x = Math.cos(angle) * radius;
        canGroup.position.z = Math.sin(angle) * radius;
        canGroup.rotation.y = -angle;

        cansGroup.add(canGroup);
    }

    scene.add(cansGroup);
    camera.position.set(0, 3, 8);
    camera.lookAt(0, 0, 0);

    // Animation
    let time = 0;
    function animate() {
        requestAnimationFrame(animate);
        time += 0.01;

        cansGroup.rotation.y += 0.005;

        // Animate individual cans
        cansGroup.children.forEach((can, index) => {
            can.position.y = Math.sin(time + index) * 0.3;
            can.rotation.y += 0.01;
        });

        // Animate light
        pointLight.position.x = Math.sin(time) * 5;
        pointLight.position.z = Math.cos(time) * 5;

        renderer.render(scene, camera);
    }

    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}

// Initialize all scenes when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Small delay to ensure containers are rendered
    setTimeout(() => {
        initHeroScene();
        initRoomScene();
        initAboutScene();
    }, 100);
});

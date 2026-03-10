// ===========================
// THREE.JS VAN 3D VIEWER
// ===========================

class Van3DViewer {
  constructor() {
    this.container = document.getElementById("van3d");
    this.loader = document.getElementById("van3d-loader");
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.van = null;
    this.isDragging = false;
    this.previousMouse = { x: 0, y: 0 };
    this.targetRotation = { x: 0, y: 0 };
    this.init();
  }

  init() {
    if (!this.container) {
      console.error("Van3D container not found with id='van3d'");
      return;
    }

    try {
      console.log("Starting Van3DViewer initialization...");
      this.setupScene();
      console.log("Scene setup complete");
      this.setupLights();
      console.log("Lights setup complete");
      this.setupRenderer();
      console.log("Renderer setup complete");
      this.setupControls();
      console.log("Controls setup complete");
      this.loadModel();
      console.log("Model loading started");
      this.animate();
      this.setupEventListeners();
      console.log("Van3DViewer fully initialized");
    } catch (error) {
      console.error("Error during Van3D initialization:", error);
      console.error("Error details:", error.message, error.stack);
      this.showError("Impossible de charger la visualisation 3D");
    }
  }

  setupScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xf5f5f5);
    this.scene.fog = new THREE.Fog(0xf5f5f5, 100, 200);
  }

  setupLights() {
    // Lumière ambiante douce
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    this.scene.add(ambientLight);

    // Lumière directionnelle (principal)
    const mainLight = new THREE.DirectionalLight(0xffffff, 1);
    mainLight.position.set(8, 12, 8);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 2048;
    mainLight.shadow.mapSize.height = 2048;
    mainLight.shadow.camera.left = -20;
    mainLight.shadow.camera.right = 20;
    mainLight.shadow.camera.top = 20;
    mainLight.shadow.camera.bottom = -20;
    this.scene.add(mainLight);

    // Lumière de remplissage (droite)
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.4);
    fillLight.position.set(-8, 6, 8);
    this.scene.add(fillLight);

    // Lumière de contre-jour (arrière)
    const backLight = new THREE.DirectionalLight(0xffffff, 0.3);
    backLight.position.set(0, 8, -10);
    this.scene.add(backLight);
  }

  setupRenderer() {
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });

    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowShadowMap;
    this.renderer.toneMapping = THREE.LinearToneMapping;

    this.container.appendChild(this.renderer.domElement);

    // Caméra
    this.camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    this.camera.position.set(0, 2, 6);
    this.camera.lookAt(0, 0, 0);
  }

  setupControls() {
    // Contrôle à la molette
    this.container.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        const zoomSpeed = 0.1;
        const direction = e.deltaY > 0 ? 1 : -1;
        const distance = Math.sqrt(this.camera.position.x ** 2 + this.camera.position.y ** 2 + this.camera.position.z ** 2);
        const newDistance = Math.max(2, Math.min(15, distance + direction * zoomSpeed));
        const ratio = newDistance / distance;

        this.camera.position.x *= ratio;
        this.camera.position.y *= ratio;
        this.camera.position.z *= ratio;
      },
      { passive: false },
    );
  }

  setupEventListeners() {
    this.container.addEventListener("mousedown", (e) => {
      this.isDragging = true;
      this.previousMouse = { x: e.clientX, y: e.clientY };
    });

    this.container.addEventListener("mousemove", (e) => {
      if (this.isDragging && this.van) {
        const deltaX = e.clientX - this.previousMouse.x;
        const deltaY = e.clientY - this.previousMouse.y;

        this.targetRotation.y += deltaX * 0.01;
        this.targetRotation.x += deltaY * 0.01;

        this.previousMouse = { x: e.clientX, y: e.clientY };
      }
    });

    this.container.addEventListener("mouseup", () => {
      this.isDragging = false;
    });

    this.container.addEventListener("mouseleave", () => {
      this.isDragging = false;
    });

    window.addEventListener("resize", () => this.onWindowResize());
  }

  loadModel() {
    // Essayer de charger le modèle OBJ d'abord
    console.log("Attempting to load OBJ model...");
    this.loadOBJModel();
  }

  loadOBJModel() {
    // Vérifier si OBJLoader est disponible (essayer plusieurs emplacements)
    const ObjLoaderClass = THREE.OBJLoader || window.OBJLoader;
    const MtlLoaderClass = THREE.MTLLoader || window.MTLLoader;

    if (!ObjLoaderClass || !MtlLoaderClass) {
      console.warn("OBJLoader or MTLLoader not available");
      console.warn("Available:", { ObjLoader: !!ObjLoaderClass, MtlLoader: !!MtlLoaderClass });
      this.createDefaultVan();
      return;
    }

    const objLoader = new ObjLoaderClass();
    const mtlLoader = new MtlLoaderClass();

    // Charger d'abord le MTL (matériaux)
    mtlLoader.load(
      "/static/models/van.mtl",
      (materials) => {
        objLoader.setMaterials(materials);

        // Puis charger l'OBJ avec les matériaux
        objLoader.load(
          "/static/models/van.obj",
          (object) => {
            console.log("OBJ model loaded successfully");
            this.van = object;

            // Centrer le modèle
            const box = new THREE.Box3().setFromObject(this.van);
            const center = box.getCenter(new THREE.Vector3());
            this.van.position.sub(center);

            // Ajuster l'échelle si nécessaire
            const size = box.getSize(new THREE.Vector3());
            const maxDim = Math.max(size.x, size.y, size.z);
            const scale = 3 / maxDim;
            this.van.scale.multiplyScalar(scale);

            // Ombres
            this.van.traverse((child) => {
              if (child.isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
              }
            });

            this.scene.add(this.van);
            if (this.loader) this.loader.style.display = "none";
          },
          undefined,
          (error) => {
            console.warn("OBJ loading failed:", error.message);
            console.log("Using default generated van");
            this.createDefaultVan();
          },
        );
      },
      undefined,
      (error) => {
        console.warn("MTL loading failed:", error.message);
        console.log("Loading OBJ without materials");

        // Charger OBJ sans matériaux
        objLoader.load(
          "/static/models/van.obj",
          (object) => {
            console.log("OBJ model loaded (no materials)");
            this.van = object;

            const box = new THREE.Box3().setFromObject(this.van);
            const center = box.getCenter(new THREE.Vector3());
            this.van.position.sub(center);

            const size = box.getSize(new THREE.Vector3());
            const maxDim = Math.max(size.x, size.y, size.z);
            const scale = 3 / maxDim;
            this.van.scale.multiplyScalar(scale);

            this.van.traverse((child) => {
              if (child.isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
                // Appliquer une couleur par défaut
                if (!child.material) {
                  child.material = new THREE.MeshStandardMaterial({ color: 0xd4a574 });
                }
              }
            });

            this.scene.add(this.van);
            if (this.loader) this.loader.style.display = "none";
          },
          undefined,
          (error) => {
            console.warn("OBJ loading failed:", error.message);
            console.log("Using default generated van");
            this.createDefaultVan();
          },
        );
      },
    );
  }

  createDefaultVan() {
    // Créer un van par défaut si le GLB ne charge pas
    this.van = new THREE.Group();

    // Carosserie
    const bodyGeom = new THREE.BoxGeometry(2, 1.5, 4);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xd4a574,
      metalness: 0.4,
      roughness: 0.6,
    });
    const body = new THREE.Mesh(bodyGeom, bodyMat);
    body.position.y = 0.8;
    body.castShadow = true;
    body.receiveShadow = true;
    this.van.add(body);

    // Toit
    const roofGeom = new THREE.CylinderGeometry(1, 1, 4, 32);
    const roofMat = new THREE.MeshStandardMaterial({
      color: 0x8b6f47,
      metalness: 0.3,
      roughness: 0.7,
    });
    const roof = new THREE.Mesh(roofGeom, roofMat);
    roof.position.y = 2.2;
    roof.castShadow = true;
    roof.receiveShadow = true;
    this.van.add(roof);

    // Pare-brise
    const windGeom = new THREE.PlaneGeometry(1.8, 0.8);
    const windMat = new THREE.MeshStandardMaterial({
      color: 0x87ceeb,
      transparent: true,
      opacity: 0.7,
    });
    const windshield = new THREE.Mesh(windGeom, windMat);
    windshield.position.set(0, 0.9, -2);
    this.van.add(windshield);

    // Fenêtres
    for (let i = 0; i < 2; i++) {
      const winGeom = new THREE.PlaneGeometry(0.6, 0.7);
      const window = new THREE.Mesh(winGeom, windMat);
      window.position.set(1.02, 1, -1 + i * 1.5);
      this.van.add(window);
    }

    // Roues
    const wheelGeom = new THREE.CylinderGeometry(0.35, 0.35, 0.25, 32);
    const wheelMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      metalness: 0.5,
      roughness: 0.8,
    });

    const wheelPositions = [
      { x: -1, z: -1 },
      { x: 1, z: -1 },
      { x: -1, z: 1 },
      { x: 1, z: 1 },
    ];

    for (let pos of wheelPositions) {
      const wheel = new THREE.Mesh(wheelGeom, wheelMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(pos.x, 0.35, pos.z);
      wheel.castShadow = true;
      wheel.receiveShadow = true;
      this.van.add(wheel);
    }

    this.scene.add(this.van);
    if (this.loader) this.loader.style.display = "none";
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    if (this.van) {
      // Rotation lisse
      this.van.rotation.x += (this.targetRotation.x - this.van.rotation.x) * 0.1;
      this.van.rotation.y += (this.targetRotation.y - this.van.rotation.y) * 0.1;

      // Rotation auto si pas d'interaction
      if (!this.isDragging) {
        this.targetRotation.y += 0.002;
      }
    }

    this.renderer.render(this.scene, this.camera);
  }

  onWindowResize() {
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  showError(message) {
    if (this.loader) {
      this.loader.innerHTML = `<p style="color: #e74c3c;">${message}</p>`;
    }
  }
}

// Initialiser une fois que tous les scripts sont chargés
// 'load' event fires after DOMContentLoaded AND all external scripts
window.addEventListener("load", () => {
  if (typeof THREE !== "undefined") {
    try {
      new Van3DViewer();
      console.log("Van3DViewer initialized successfully");
    } catch (err) {
      console.error("Error initializing Van3DViewer:", err);
    }
  } else {
    console.error("THREE.js not loaded - check script loading order");
  }
});

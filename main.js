/* PSP PORTFOLIO — main.js */

/* ▼▼▼ EDITA TUS JUEGOS ▼▼▼
   desc      → párrafos de la descripción (uno por línea de la lista)
   features  → (opcional) características: [título, texto]
   roleTitle → tu papel en el juego; role → lo que hiciste (una línea por punto)
   gameJam   → true si se hizo en una game jam (sale la etiqueta "GAME JAM")
   trailer   → (opcional) vídeo .mp4 que se reproduce en la portada de la PSP
   gallery   → (opcional) capturas que salen en la info (se amplían al tocarlas)
   comingSoon→ true si aún no está listo: portada "coming soon", texto de
               "más contenido próximamente" y JUGAR / VER GDD bloqueados
               con un candado (al quitarlo, todo vuelve a funcionar normal)
*/
const GAMES = [
  {
    title:"Corazón de Guerra",
    genre:"Plataforma y puzle",
    year:"2024",
    desc:[
      "Vive la aventura de Hermes, un joven que se ve obligado a servir en el ejército como mensajero. Observa el deterioro de la guerra desde la perspectiva de un niño."
    ],
    roleTitle:"Arte y diseño",
    role:[
      "Fondos de la trinchera, de la pantalla de inicio y de la casa.",
      "Idea de la narrativa.",
      "Diseño del nivel."
    ],
    tags:["Construct 3","2D","Pixel Art","Narrativa"],
    discColor:"#5b4100",
    accentColor:"#b58200",
    cover: "cover/Corazon_cover.webp",
    trailer: "videos/Corazon_trailer.mp4",
    gallery: ["galeria/corazon_1.webp","galeria/corazon_2.webp","galeria/corazon_3.webp"],
    discModel: "models/Corazon_de_guerra.glb",
    animModel: "models/Corazon_de_guerra_anim.glb",
    playUrl: "https://xiilastudio.itch.io/corazon-de-guerra",
    gddUrl: "docs/GDD_Corazon.pdf"
  },
  {
    title:"Que no te Coma el Amor",
    genre:"Narrativa y simulador de citas",
    year:"2024",
    gameJam: true,
    desc:[
      "¿Qué pasa si el amor también oculta un misterio?",
      "En este juego inspirado en la película Tesis, te pondrás en la piel de un estudiante de cine mientras intentas acercarte a Chema y Bosco. ¿Será un simple juego de citas, o hay algo más bajo la superficie?",
      "Tu objetivo es interactuar con los personajes, elegir tus respuestas con cuidado y descubrir los secretos ocultos detrás de sus palabras. ¡Pero atención! Hay más de lo que parece.",
      "Cuando veas el ícono de una en la parte superior derecha, actívalo para explorar el escenario. Busca un símbolo especial, una \",\", y arrástralo a una de las respuestas para cambiar su significado. Esto te permitirá desbloquear pistas y progresar hacia el verdadero final.",
      "¿Estás listo para descifrar la verdad y conquistar sus corazones... o sus secretos?"
    ],
    features:[
      ["Narrativa ramificada", "Cada decisión influye directamente en el desarrollo de la trama. Desde conversaciones triviales hasta momentos críticos, cada acción te acerca a un final diferente."],
      ["Poder de la coma", "Usa la coma para alterar el significado y la historia en la opción principal."]
    ],
    roleTitle:"Arte y dirección visual",
    role:[
      "Fondos de cada escena.",
      "Logo del juego.",
      "Definición del estilo visual del juego.",
      "Apoyo en la implementación de las expresiones de los personajes en cada diálogo."
    ],
    tags:["Construct 3","Game Jam","Narrativa"],
    discColor:"#4e0000",
    accentColor:"#b90000",
    cover: "cover/Coma_cover.webp",
    gallery: ["galeria/coma_1.webp","galeria/coma_2.webp","galeria/coma_3.webp"],
    discModel: "models/Que_no_te_coma_el_amor.glb",
    animModel: "models/Que_no_te_coma_el_amor_anim.glb",
    playUrl: "https://axiada.itch.io/tesiscoma",
  },
  {
    title:"Clashing Blocks",
    genre:"Rompecabezas y plataformas",
    year:"2025",
    desc:[
      "El mago Alexias protege sus cereales supremos. El caballero Pavel, hambriento, ha escalado la torre para robárselos. Un duelo absurdo donde el desayuno es el premio."
    ],
    roleTitle:"Arte y diseño",
    role:[
      "Arte y animación del fondo.",
      "Pixel art del HUD y diseño de la interfaz.",
      "Diseño y pixel art de los retratos del mago y del caballero.",
      "Diseño del sistema de vida.",
      "Animación del cereal del final.",
      "Apoyo en el diseño de mecánicas."
    ],
    tags:["Unity","2D","Pixel Art","Cooperativo local"],
    discColor:"#29003e",
    accentColor:"#8101c1",
    cover: "cover/Clashing_cover.webp",
    trailer: "videos/Clashing_trailer.mp4",
    gallery: ["galeria/clashing_1.webp","galeria/clashing_2.webp","galeria/clashing_3.webp"],
    discModel: "models/Clashing_blocks.glb",
    animModel: "models/Clashing_blocks_anim.glb",
    playUrl: "https://clashing-blocks.itch.io/clashing-blocks",
    gddUrl: "docs/GDD_ClashingBlocks.pdf"
  },
  {
    title:"Rush Hour",
    genre:"Juego de Lógica",
    year:"2026",
    desc:[
      "Versión digital del clásico juego de mesa de lógica. Tu objetivo es sacar el coche rojo del atasco deslizando el resto de vehículos por el tablero: cada coche solo puede moverse hacia delante o hacia atrás, así que cada movimiento cuenta.",
      "Cada nivel es un pequeño puzle con una única salida. Un desarrollo exprés centrado en trasladar a la pantalla las reglas y la sensación del tablero físico."
    ],
    roleTitle:"Desarrollo completo en solitario",
    role:[
      "Diseño, programación e implementación en Unity, todo hecho por mí.",
      "Assets gráficos externos."
    ],
    tags:["Unity","C#","2D","Lógica"],
    discColor:"#6a2300",
    accentColor:"#ed5001",
    cover: "cover/Rush_cover.webp",
    trailer: "videos/Rush_trailer.mp4",
    gallery: ["galeria/rush_1.webp","galeria/rush_2.webp","galeria/rush_3.webp"],
    discModel: "models/Rush_hour.glb",
    animModel: "models/Rush_hour_anim.glb",
    playUrl: "https://itch.io",
    gddUrl: "docs/GDD_RushHour.pdf"
  },
  {
    title:"Over Zhousands",
    genre:"Gestión de Recursos y Tropas",
    year:"2026",
    desc:[
      "Over Zhousands es un juego de ambientación postapocalíptica y estilo cartoon, de gestión de recursos y unidades, donde controlas tu propia colonia de zombis.",
      "Construye tu aZentamiento para fortalecer a tu horda y atacar a los humanos supervivientes hasta dominar el territorio."
    ],
    roleTitle:"Diseñador",
    role:[
      "Diseño y montaje de los niveles (level design).",
      "Core loop y mecánica de selección de zombis.",
      "Diseño de la cámara.",
      "Tipos de ataque de los zombis, y vida y daño de humanos y zombis.",
      "Corrección de fallos en la destrucción de objetos y arreglo del NavMesh.",
      "Scripts del hover de los botones y de la animación del logo del menú.",
      "Logo del equipo Sick Gecko.",
      "Concept art de las estructuras de la base humana y de la zombi.",
      "Implementación en Unity de los assets externos."
    ],
    tags:["Unity","3D","Gestión","Zombis"],
    discColor:"#0e4500",
    accentColor:"#1fb501",
    cover: "cover/Over_cover.webp",
    trailer: "videos/Over_trailer.mp4",
    gallery: ["galeria/over_1.webp","galeria/over_2.webp","galeria/over_3.webp","galeria/over_4.webp"],
    discModel: "models/Over_zhousands.glb",
    animModel: "models/Over_zhousands_anim.glb",
    playUrl: "https://sickgecko.itch.io/over-zhousands",
    gddUrl: "docs/GDD_OverZhousands.pdf"
  },
  {
    title:"Atrapa el Barquillo",
    genre:"Gestión de tiempo y Acción arcade",
    year:"2026",
    comingSoon: false,
    gameJam: true,
    desc:[
      ""
    ],
    roleTitle:"Diseñador",
    role:[
      "",
      "",
      ""
    ],
    tags:["Unity","3D"],
    discColor:"#5b3200",
    accentColor:"#b55b00",
    cover: "cover/Atrapa_el_barquillo_cover.png",
    discModel: "models/Atrapa_el_barquillo.glb",
    animModel: "models/Atrapa_el_barquillo_anim.glb",
    playUrl: "https://atrapaelbarquillo.itch.io/atrapa-el-barquillo",
    gddUrl: "docs/"
  },
  {
    title:"Drowned Cape - Cooming Soon",
    genre:"Supervivencia y gestión con defensa",
    year:"2026",
    comingSoon: true,
    desc:[
      ""
    ],
    roleTitle:"Diseñador",
    role:[
      "",
      "",
      ""
    ],
    tags:["Unity","3D","Supervivencia","Monstruos"],
    discColor:"#00275b",
    accentColor:"#0051b5",
    cover: "cover/",
    discModel: "models/Cooming_soon.glb",
    animModel: "models/Cooming_soon_anim.glb",
    playUrl: "",
    gddUrl: "docs/"
  }
];
/* ▲▲▲ FIN EDICIÓN ▲▲▲ */

const FORCE_UMD_ROTATION = false;
const MANUAL_UMD_ROTATION = [0, Math.PI, 0];

const INSERT_ANIM_SCALE  = 60;          
const INSERT_ANIM_OFFSET = [0, 0, 0];  
const INSERT_ANIM_TIMESCALE = 0.9;     
const INSERT_ANIM_HOLD_MS   = 150;
const PSP_BOOT_TRIGGER_MS   = 150;
const PSP_LOAD_MS           = 750;   // lo que dura la pantalla de carga dentro de la PSP
const SIDE_HIDE_OFFSET_PX   = 700;

/* ═══ ANCHO DE CADA DISCO EN EL CARRUSEL ═══
   Ya no es un número fijo: se mide del CSS (ancho del disco + márgenes),
   porque en móvil/tablet los discos son más pequeños. Si esto no
   coincide con el CSS, el disco central deja de quedar en el centro. */
let ITEM_W = 380;

function measureItemWidth() {
  const item = DOM.carouselTrack && DOM.carouselTrack.querySelector('.umd-item');
  if (!item) return;
  const cs = getComputedStyle(item);
  // offsetWidth ignora el transform: scale() que pone el carrusel
  ITEM_W = item.offsetWidth + parseFloat(cs.marginLeft) + parseFloat(cs.marginRight);
}

/* ═══ PANTALLA DE LA PSP DENTRO DEL MODELO 3D ═══
   Rectángulo de la pantalla en coordenadas del modelo, una vez escalado a
   PSP_TARGET_SIZE (15 de ancho). Medido sobre un render del modelo. Se usa
   para encuadrar la cámara y colocar el HTML (#psp-screen) justo encima. */
const PSP_TARGET_SIZE = 15;
const PSP_SCREEN_RECT = { x0: -4.251, x1: 4.300, y0: -2.312, y1: 2.836, z: 0.518 };
const PSP_MIN_SCREEN_PX = 560;        // por debajo de esto ya no se usa el encuadre de escritorio
const PSP_FULLSCREEN_BELOW_PX = 480;  // si la pantalla de la PSP mediría menos, info a pantalla completa
let pspFullscreen = false;

/* ═══ ESTADO ═══ */
let currentIdx  = 0;
let trackOffset = 0;
/* Carrusel en bucle: después del último disco vuelve el primero (y al revés).
   curPos es la posición "continua" del carrusel (va animándose hacia
   targetPos); cada disco se coloca a su distancia más corta de ella. */
let curPos = 0, targetPos = 0;
const wrapDelta = (d, n) => { d = ((d % n) + n) % n; return d > n / 2 ? d - n : d; };   // -n/2 .. n/2        
let appState    = 'carousel';
let umdScenes   = [];
let umdTemplates = [];
let pspGLTF     = null;
let pspRenderer = null, pspScene = null, pspCamera = null, pspModel = null;
let modelsReady = 0;
let clockTimer  = null;

/* inserción */
let insertingScene = null;  

/* inserción — animación real vía Blender (.glb + AnimationMixer).
   Un único canvas/renderer compartido por las 5 animaciones: antes había
   uno por juego (11 contextos WebGL en total) y en móviles el navegador
   empieza a cerrar contextos y los discos desaparecen. */
let insertAnimGLTFs    = [];
let insertAnimData     = [];
let insertAnimCanvas   = null;
let insertAnimRenderer = null;
let activeInsertAnim   = null;
let insertAnimPlaying  = false;
let pspLastW = 0, pspLastH = 0;
let pspNeedsRender = true;  // la PSP está quieta: solo se vuelve a dibujar si cambia algo

/* ═══ CACHÉ DOM ═══ */
let DOM = {};

function cacheDOM() {
  DOM.loadBar          = document.querySelector('.intro-load-bar');
  DOM.carouselOuter    = document.getElementById('carousel-outer');
  DOM.carouselTrack    = document.getElementById('carousel-track');
  DOM.dotsNav          = document.getElementById('dots-nav');
  DOM.gameNameDisplay  = document.getElementById('game-name-display');
  DOM.gameGenreDisplay = document.getElementById('game-genre-display');
  DOM.bottomUi         = document.getElementById('bottom-ui');
  DOM.header           = document.getElementById('header');
  DOM.labelSelect      = document.getElementById('label-select');
  DOM.viewCarousel     = document.getElementById('view-carousel');
  DOM.viewPsp          = document.getElementById('view-psp');
  DOM.btnBack          = document.getElementById('btn-back');
  DOM.pspCanvas        = document.getElementById('psp-canvas');
  DOM.screenIdle       = document.getElementById('screen-idle');
  DOM.screenGame       = document.getElementById('screen-game');
  DOM.pspScreen        = document.getElementById('psp-screen');
  DOM.sgTitle          = document.getElementById('sg-title');
  DOM.sgGenre          = document.getElementById('sg-genre');
  DOM.sgTitleInfo      = document.getElementById('sg-title-info');
  DOM.sgGenreInfo      = document.getElementById('sg-genre-info');
  DOM.sgYear           = document.getElementById('sg-year');
  DOM.sgDesc           = document.getElementById('sg-desc');
  DOM.sgTags           = document.getElementById('sg-tags');
  DOM.sgTime           = document.getElementById('sg-time');
  DOM.sgBody           = document.querySelector('.sg-body');
  DOM.sgBgImg          = document.getElementById('sg-bg-img');
  DOM.btnPlay          = document.getElementById('sg-btn-play');
  DOM.btnGdd           = document.getElementById('sg-btn-gdd');
  DOM.sgContent        = document.getElementById('sg-content');
  DOM.sgInfoPage       = document.getElementById('sg-info-page');
  DOM.sgScrollArrow    = document.getElementById('sg-scroll-arrow');
  DOM.sgScrollArrowIcon= document.getElementById('sg-scroll-arrow-icon');
  DOM.heroVideo        = document.getElementById('sg-hero-video');
  DOM.soundBtn         = document.getElementById('sg-sound');
  DOM.lightbox         = document.getElementById('sg-lightbox');
  setupTrailerAndGallery();

  DOM.btnExtras        = document.getElementById('btn-extras');
  DOM.circleFill       = document.getElementById('circle-fill');

  // La flecha es el ÚNICO control para pasar de la portada a la info
  // y viceversa — no hay scroll libre. Alterna la clase 'showing-info'
  // en #sg-content (el CSS se encarga de deslizar ambas páginas) y
  // voltea el icono de la flecha (↓ = ir a la info, ↑ = volver a portada).
  if (DOM.sgScrollArrow && DOM.sgContent) {
    DOM.sgScrollArrow.addEventListener('click', () => {
      const showingInfo = DOM.sgContent.classList.toggle('showing-info');
      if (showingInfo) pauseTrailer(); else playTrailer();   // el vídeo solo corre si se ve
      if (DOM.sgScrollArrowIcon) {
        DOM.sgScrollArrowIcon.classList.toggle('fa-chevron-down', !showingInfo);
        DOM.sgScrollArrowIcon.classList.toggle('fa-chevron-up', showingInfo);
      }
    });
  }

  // Botón de contenido extra: la pantalla se tapa con el círculo y,
  // ya tapada del todo, navegamos de verdad a extra.html (página aparte).
  if (DOM.btnExtras) {
    DOM.btnExtras.addEventListener('click', () => {
      if (appState !== 'carousel') return;
      playCircleWipe(DOM.btnExtras, () => {
        window.location.href = 'extra.html';
      }, /* shrinkBack */ false);
    });
  }
}

/**
 * Transición tipo "iris": un círculo crece desde el botón que se
 * pulsó hasta tapar toda la pantalla (con pasos, no suave, para dar
 * sensación pixel/retro). Cuando la pantalla queda ya tapada del
 * todo, se ejecuta onCovered().
 *
 * - shrinkBack = true  (por defecto): tras onCovered(), el círculo
 *   se encoge de vuelta a 0, revelando lo nuevo EN LA MISMA página.
 * - shrinkBack = false: se queda tapado — se usa justo antes de
 *   navegar a otra página (extra.html), donde esa página arranca
 *   ya "tapada" y hace ella misma la animación de destape (ver
 *   extra.html) para que la transición se sienta continua.
 */
function playCircleWipe(originEl, onCovered, shrinkBack = true) {
  if (!DOM.circleFill) { onCovered(); return; }

  const rect = originEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  DOM.circleFill.style.left = cx + 'px';
  DOM.circleFill.style.top  = cy + 'px';

  // Aseguramos que arranca en 0 (por si venimos de una transición anterior)
  DOM.circleFill.classList.remove('expand');
  void DOM.circleFill.offsetWidth; // fuerza reflow para reiniciar la transición

  const onExpandEnd = () => {
    DOM.circleFill.removeEventListener('transitionend', onExpandEnd);
    onCovered();
    if (shrinkBack) {
      // Pequeña pausa con la pantalla tapada del todo antes de destapar
      setTimeout(() => {
        DOM.circleFill.classList.remove('expand');
      }, 100);
    }
  };
  DOM.circleFill.addEventListener('transitionend', onExpandEnd);
  requestAnimationFrame(() => DOM.circleFill.classList.add('expand'));
}

/* ═══ LOADING ═══
   La barra se busca ya aquí: antes se buscaba en cacheDOM(), que solo se
   llama al terminar de cargar, así que la barra nunca llegaba a moverse. */
DOM.loadBar = document.querySelector('.intro-load-bar');
let fakePct = 0;
const fakeTimer = setInterval(() => {
  fakePct = Math.min(fakePct + Math.random() * 6, 60);
  setLoadBar(Math.max(fakePct, 60 * modelsReady / TOTAL_MODELS));
}, 180);

function setLoadBar(pct) {
  if (DOM.loadBar) DOM.loadBar.style.width = Math.min(100, pct) + '%';
}

function modelLoaded() {
  modelsReady++;
  setLoadBar(60 + 40 * modelsReady / TOTAL_MODELS);
  if (modelsReady >= TOTAL_MODELS) {
    clearInterval(fakeTimer);
    setLoadBar(100);
    setupInsertAnimScenes();
    setTimeout(init, 350);
  }
}

/* ═══ GLTF LOADER ═══ */
const gltfLoader = new THREE.GLTFLoader();

const TOTAL_MODELS = 1 + (GAMES.length * 2);

gltfLoader.load('models/sony_psp.glb',
  g => { pspGLTF = g; modelLoaded(); }, undefined,
  () => { pspGLTF = null; modelLoaded(); });

GAMES.forEach((game, i) => {
  gltfLoader.load(game.discModel,
    g => { umdTemplates[i] = g.scene; modelLoaded(); }, undefined,
    () => { umdTemplates[i] = null; modelLoaded(); });

  gltfLoader.load(game.animModel,
    g => { insertAnimGLTFs[i] = g; modelLoaded(); }, undefined,
    () => { insertAnimGLTFs[i] = null; modelLoaded(); });
});

/* ═══ SONIDO ═══ */
let audioCtx = null;   // se crea una vez y se reutiliza (antes uno nuevo por cada cartucho)
function playPSPSound() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const ctx = audioCtx;
    if (ctx.state === 'suspended') ctx.resume();
    const sr = ctx.sampleRate, dur = 1.8;
    const buf = ctx.createBuffer(1, sr * dur, sr);
    const d   = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      const t = i / sr, f = 40 + 80 * Math.min(t / 0.8, 1);
      d[i] = (Math.sin(2*Math.PI*f*t)*0.15 + (Math.random()*2-1)*0.04*Math.max(0,1-t/dur)
             + (t<0.5?Math.sin(2*Math.PI*8*t)*0.08:0)) * Math.min(t*4,1) * Math.max(0,1-(t-1.2)/0.6);
    }
    const src=ctx.createBufferSource(); src.buffer=buf;
    const flt=ctx.createBiquadFilter(); flt.type='lowpass'; flt.frequency.value=800;
    const gn=ctx.createGain(); gn.gain.value=0.5;
    src.connect(flt); flt.connect(gn); gn.connect(ctx.destination); src.start();

    const cb=ctx.createBuffer(1,2048,sr); const cd=cb.getChannelData(0);
    for(let i=0;i<2048;i++) cd[i]=(Math.random()*2-1)*Math.exp(-i/180);
    const cs=ctx.createBufferSource(); cs.buffer=cb;
    const cg=ctx.createGain(); cg.gain.value=0.85;
    cs.connect(cg); cg.connect(ctx.destination); cs.start();
  } catch(e) {}
}

/* ═══ INIT ═══ */
function init() {
  cacheDOM();
  buildCarousel();
  measureItemWidth();
  buildPSP();
  buildDots();

  trackOffset = centeredOffset(0);
  applyTrackTransform(trackOffset);
  updateLabels();
  updateDots();
  updateScales();

  introReady();   // ya se puede pasar del inicio al carrusel
  requestAnimationFrame(animLoop);
}

function centeredOffset(idx) {
  const outerW = DOM.carouselOuter ? DOM.carouselOuter.offsetWidth : window.innerWidth;
  return (outerW / 2) - (idx * ITEM_W) - (ITEM_W / 2);
}

function applyTrackTransform(offset) {
  if (DOM.carouselTrack) DOM.carouselTrack.style.transform = `translateX(${offset}px)`;
}

/* ═══ BUILD CAROUSEL ═══ */
function buildCarousel() {
  umdScenes = [];
  if (!DOM.carouselTrack) return;
  DOM.carouselTrack.innerHTML = '';

  GAMES.forEach((game, i) => {
    const item = document.createElement('div');
    item.className = 'umd-item';

    const cv = document.createElement('canvas');
    cv.className = 'umd-canvas';
    cv.width = cv.height = 500;

    const shadowEl = document.createElement('div');
    shadowEl.className = 'umd-shadow';

    item.appendChild(cv);
    item.appendChild(shadowEl);
    DOM.carouselTrack.appendChild(item);

    const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setClearColor(0, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    camera.position.set(0, 0, 8);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const kl = new THREE.DirectionalLight(0xffffff, 2.2); kl.position.set(5, 8, 7); scene.add(kl);
    const fl = new THREE.DirectionalLight(0x99aaff, 0.5); fl.position.set(-5, -2, 4); scene.add(fl);
    const rl = new THREE.DirectionalLight(0xffeedd, 0.35); rl.position.set(0, -6, -5); scene.add(rl);
    const glowLight = new THREE.PointLight(parseInt(game.accentColor.replace('#',''), 16), 1.0, 9);
    glowLight.position.set(0, 0, 3); scene.add(glowLight);

    let mesh;
    const gameUmdTemplate = umdTemplates[i];
    if (gameUmdTemplate) {
      mesh = gameUmdTemplate.clone();

      const box0  = new THREE.Box3().setFromObject(mesh);
      const size0 = box0.getSize(new THREE.Vector3());
      const maxD  = Math.max(size0.x, size0.y, size0.z);
      const sc    = 4.2 / maxD;
      mesh.scale.setScalar(sc);
      mesh.scale.x *= 1.05;

      if (FORCE_UMD_ROTATION) {
        mesh.rotation.set(MANUAL_UMD_ROTATION[0], MANUAL_UMD_ROTATION[1], MANUAL_UMD_ROTATION[2]);
      } else {
        const flatRots = [
          [0,0,0], [0,Math.PI,0],
          [Math.PI/2,0,0], [-Math.PI/2,0,0],
          [0,0,Math.PI/2], [0,0,-Math.PI/2],
          [Math.PI/2,0,Math.PI/2], [-Math.PI/2,0,Math.PI/2],
        ];
        let bestScore = -Infinity, bestRot = [0,0,0];
        for (const r of flatRots) {
          mesh.rotation.set(r[0],r[1],r[2]);
          mesh.updateMatrixWorld(true);
          const b = new THREE.Box3().setFromObject(mesh);
          const s = b.getSize(new THREE.Vector3());
          const score = (s.x * s.y) / (s.z * s.z + 0.001);
          if (score > bestScore) { bestScore = score; bestRot = r; }
        }

        const candidateA = bestRot;
        const candidateB = [bestRot[0], bestRot[1] + Math.PI, bestRot[2]];

        function frontZBias(rot) {
          mesh.rotation.set(rot[0],rot[1],rot[2]);
          mesh.updateMatrixWorld(true);
          let totalZ = 0, count = 0;
          const v = new THREE.Vector3();
          mesh.traverse(n => {
            if (n.isMesh && n.geometry && n.geometry.attributes.position) {
              const posAttr = n.geometry.attributes.position;
              const step = Math.max(1, Math.floor(posAttr.count / 200));
              for (let vi = 0; vi < posAttr.count; vi += step) {
                v.fromBufferAttribute(posAttr, vi);
                v.applyMatrix4(n.matrixWorld);
                totalZ += v.z;
                count++;
              }
            }
          });
          return count ? totalZ / count : 0;
        }

        const zA = frontZBias(candidateA);
        const zB = frontZBias(candidateB);
        bestRot = zA >= zB ? candidateA : candidateB;

        mesh.rotation.set(bestRot[0], bestRot[1], bestRot[2]);
      }

      mesh.updateMatrixWorld(true);
      const box1    = new THREE.Box3().setFromObject(mesh);
      const center1 = box1.getCenter(new THREE.Vector3());
      mesh.position.sub(center1);
      const col = new THREE.Color(game.discColor);
      mesh.traverse(n => {
          if (n.isMesh) {
              const m = n.material.clone();
              m.color.lerp(col, 0.2);

              n.material = m;
          }
      });

    } else {
      // Sin modelo (.glb que no carga): no se dibuja nada en su sitio. Antes
      // se fabricaba un disco con código; ya no, para no gastar de más.
      mesh = null;
    }

    if (mesh) scene.add(mesh);
    item.addEventListener('click', () => onUMDClick(i));

    umdScenes.push({
      renderer, scene, camera, mesh, item,
      game,
      scale: 1, opacity: 1, sideOffset: 0,
      baseRotX: mesh ? mesh.rotation.x : 0,
      baseRotY: mesh ? mesh.rotation.y : 0,
      lastW: 0, lastH: 0
    });
  });
}

/* ═══ NAVEGACIÓN ═══ */
function navigate(dir) {
  if (appState !== 'carousel') return;
  goToDisc(currentIdx + dir);              // en bucle: no hay principio ni final
}

/* Va al disco idx por el camino más corto (dando la vuelta si hace falta) */
function goToDisc(idx) {
  const N = GAMES.length;
  const d = Math.round(wrapDelta(idx - currentIdx, N));
  targetPos += d;
  currentIdx = ((Math.round(targetPos) % N) + N) % N;
  updateLabels();
  updateDots();
}

function onUMDClick(idx) {
  if (appState !== 'carousel') return;
  if (idx !== currentIdx) { goToDisc(idx); return; }
  startInsert();
}

function updateLabels() {
  const g = GAMES[currentIdx];
  if (DOM.gameNameDisplay) {
    // El nombre va dentro de un <span> para poder colgarle en la esquina
    // la etiqueta "GAME JAM" (solo en los juegos con gameJam: true)
    const wrap = document.createElement('span');
    wrap.className = 'gn-wrap';
    wrap.textContent = g.title;
    if (g.gameJam) {
      const badge = document.createElement('span');
      badge.className = 'jam-badge';
      badge.textContent = 'GAME JAM';
      wrap.appendChild(badge);
    }
    DOM.gameNameDisplay.replaceChildren(wrap);
  }
  if (DOM.gameGenreDisplay) DOM.gameGenreDisplay.textContent = g.genre;
}

/* ═══ DOTS ═══ */
function buildDots() {
  if (!DOM.dotsNav) return;
  DOM.dotsNav.innerHTML = '';
  GAMES.forEach((_, i) => {
    const b = document.createElement('button');
    b.className = 'nav-dot' + (i === 0 ? ' active' : '');
    b.onclick = () => { if(appState!=='carousel') return; goToDisc(i); };
    DOM.dotsNav.appendChild(b);
  });
}

function updateDots() {
  if (!DOM.dotsNav) return;
  const dots = DOM.dotsNav.children;
  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.toggle('active', i === currentIdx);
  }
}

/* ═══ ESCALAS ═══ */
function updateScales() {
  const inserting = appState !== 'carousel';

  umdScenes.forEach((s, i) => {
    const rel  = wrapDelta(i - currentIdx, GAMES.length);   // distancia en bucle
    const dist = Math.abs(Math.round(rel));
    const targetScale   = dist===0 ? 1.2 : dist===1 ? 1.05 : 0.95;
    const targetOpacity = dist===0 ? 1    : dist===1 ? 0.8 : 0;
    s.targetScale   = targetScale;
    s.targetOpacity = targetOpacity;

    if (inserting && i !== currentIdx) {
      const dir = rel < 0 ? -1 : 1;
      // Hasta 1920px igual que siempre (700px). En pantallas más anchas
      // se apartan más, si no se quedaban a la vista.
      const off = window.innerWidth > 1920
        ? Math.max(SIDE_HIDE_OFFSET_PX, window.innerWidth / 2 + ITEM_W)
        : SIDE_HIDE_OFFSET_PX;
      s.targetSideOffset = dir * off;
    } else {
      s.targetSideOffset = 0;
    }
  });
}

/* ═══ SETUP INSERT ANIM — una animación distinta por juego ═══ */
function setupInsertAnimScenes() {
  insertAnimData = [];

  // Canvas + renderer únicos, compartidos por todas las animaciones
  insertAnimCanvas = document.createElement('canvas');
  insertAnimCanvas.id = 'insert-anim-canvas';
  Object.assign(insertAnimCanvas.style, {
    position: 'fixed',
    left: '0px', top: '0px', width: '0px', height: '0px',
    pointerEvents: 'none',
    zIndex: '40',
    opacity: '0',
  });
  document.body.appendChild(insertAnimCanvas);

  insertAnimRenderer = new THREE.WebGLRenderer({ canvas: insertAnimCanvas, antialias: true, alpha: true });
  insertAnimRenderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  insertAnimRenderer.setClearColor(0, 0);
  insertAnimRenderer.toneMapping = THREE.ACESFilmicToneMapping;
  insertAnimRenderer.toneMappingExposure = 1.35;

  GAMES.forEach((game, i) => {
    const gltf = insertAnimGLTFs[i];
    if (!gltf) {
      insertAnimData[i] = null;
      return;
    }

    const canvas = insertAnimCanvas;
    const renderer = insertAnimRenderer;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    camera.position.set(0, 0, 8);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const kl = new THREE.DirectionalLight(0xffffff, 2.2);
    kl.position.set(5, 8, 7);
    scene.add(kl);
    const fl = new THREE.DirectionalLight(0x99aaff, 0.5);
    fl.position.set(-5, -2, 4);
    scene.add(fl);

    const root = gltf.scene;
    root.scale.setScalar(INSERT_ANIM_SCALE);
    root.position.set(INSERT_ANIM_OFFSET[0], INSERT_ANIM_OFFSET[1], INSERT_ANIM_OFFSET[2]);
    scene.add(root);

    const mixer = new THREE.AnimationMixer(root);
    const clip = gltf.animations && gltf.animations[0];
    const action = clip ? mixer.clipAction(clip) : null;

    if (action) {
      action.setLoop(THREE.LoopOnce, 1);
      action.clampWhenFinished = true;
    }

    insertAnimData[i] = { canvas, renderer, scene, camera, mixer, action };
  });
}

function playInsertAnimation(scene, onDone) {
  const data = insertAnimData[currentIdx];

  if (!data || !data.action) {
    onDone();
    return;
  }

  activeInsertAnim = data;
  scene.item.style.opacity = '0';

  const rect  = scene.item.getBoundingClientRect();
  const baseW = Math.max(rect.width, 1);
  const baseH = Math.max(rect.height, 1);

  const mult = 3;
  const w = baseW * mult;
  const h = baseH * mult;
  const left = rect.left - baseW;
  const top  = rect.top  - baseH;

  Object.assign(data.canvas.style, {
    left:    left + 'px',
    top:     top + 'px',
    width:   w + 'px',
    height:  h + 'px',
    opacity: '1',
  });

  data.renderer.setSize(w, h, false);
  data.camera.aspect = w / h;
  data.camera.position.set(0, 0, 8 * mult);
  data.camera.updateProjectionMatrix();

  data.action.stop();
  data.action.reset();
  data.action.timeScale = INSERT_ANIM_TIMESCALE;
  data.action.play();
  insertAnimPlaying = true;

  const onFinished = (e) => {
    if (e.action !== data.action) return;
    data.mixer.removeEventListener('finished', onFinished);
    insertAnimPlaying = false;
    data.canvas.style.opacity = '0';
    activeInsertAnim = null;
    onDone();
  };

  data.mixer.addEventListener('finished', onFinished);
}

/* ═══ INSERTAR / VOLVER ═══ */
function startInsert() {
  if (appState !== 'carousel') return;
  appState = 'inserting';
  playPSPSound();

  if (DOM.bottomUi)         DOM.bottomUi.classList.add('hiding');
  if (DOM.header)           DOM.header.classList.add('hiding');
  if (DOM.labelSelect)      DOM.labelSelect.classList.add('hiding');
  if (DOM.gameNameDisplay)  DOM.gameNameDisplay.classList.add('hiding');
  if (DOM.gameGenreDisplay) DOM.gameGenreDisplay.classList.add('hiding');
  if (DOM.btnExtras)        DOM.btnExtras.classList.add('hiding');

  insertingScene = umdScenes[currentIdx];
  pspNeedsRender = true;

  playInsertAnimation(insertingScene, () => {
    setTimeout(() => {
      if (DOM.viewCarousel) DOM.viewCarousel.classList.add('hiding');
      if (DOM.viewPsp)      DOM.viewPsp.classList.add('visible');

      setTimeout(() => {
        bootScreen(GAMES[currentIdx]);
        if (DOM.btnBack) DOM.btnBack.classList.add('visible');
        appState = 'psp';
      }, PSP_BOOT_TRIGGER_MS);
    }, INSERT_ANIM_HOLD_MS);
  });
}

function goBack() {
  if (appState !== 'psp') return;
  appState = 'inserting';
  stopTrailer();
  closeLightbox();
  if (DOM.btnBack)    DOM.btnBack.classList.remove('visible');
  if (DOM.screenGame) DOM.screenGame.classList.remove('active');
  if (DOM.screenIdle) DOM.screenIdle.style.display = 'flex';
  if (DOM.viewPsp)    DOM.viewPsp.classList.remove('visible');

  setTimeout(() => {
    if (insertingScene) {
      insertingScene.item.style.opacity   = '';
      insertingScene.item.style.transform = '';
      insertingScene.lastTf = insertingScene.lastOp = null;   // que se vuelva a poner su tamaño
      insertingScene = null;
    }
    if (activeInsertAnim) {
      activeInsertAnim.canvas.style.opacity = '0';
      if (activeInsertAnim.action) activeInsertAnim.action.stop();
    }
    insertAnimPlaying = false;
    activeInsertAnim = null;

    if (DOM.bottomUi)         DOM.bottomUi.classList.remove('hiding');
    if (DOM.header)           DOM.header.classList.remove('hiding');
    if (DOM.labelSelect)      DOM.labelSelect.classList.remove('hiding');
    if (DOM.gameNameDisplay)  DOM.gameNameDisplay.classList.remove('hiding');
    if (DOM.gameGenreDisplay) DOM.gameGenreDisplay.classList.remove('hiding');
    if (DOM.btnExtras)        DOM.btnExtras.classList.remove('hiding');
    if (DOM.viewCarousel)     DOM.viewCarousel.classList.remove('hiding');

    updateLabels(); updateDots();
    appState = 'carousel';
  }, 700);
}

/* ═══ PSP 3D ═══ */
function buildPSP() {
  if (!DOM.pspCanvas) return;
  pspRenderer = new THREE.WebGLRenderer({ canvas: DOM.pspCanvas, antialias: true, alpha: true });
  pspRenderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  pspRenderer.setClearColor(0, 0);
  pspRenderer.shadowMap.enabled = true;
  pspRenderer.shadowMap.type    = THREE.PCFSoftShadowMap;
  pspRenderer.toneMapping       = THREE.ACESFilmicToneMapping;
  pspRenderer.toneMappingExposure = 1.6;

  pspScene  = new THREE.Scene();
  pspCamera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
  pspCamera.position.set(0, 0, 12);
  pspCamera.lookAt(0, 0, 0);

  pspScene.add(new THREE.AmbientLight(0xffffff, 0.5));

  const kl = new THREE.DirectionalLight(0xffffff, 3.2); 
  kl.position.set(8, 14, 10); 
  kl.castShadow = true; 
  kl.shadow.camera.left = -15;
  kl.shadow.camera.right = 15;
  kl.shadow.camera.top = 15;
  kl.shadow.camera.bottom = -15;
  kl.shadow.camera.near = 0.5;
  kl.shadow.camera.far = 30;
  kl.shadow.mapSize.set(2048, 2048);
  kl.shadow.bias = -0.0005;
  pspScene.add(kl);

  const fl = new THREE.DirectionalLight(0x8899ff, 0.7); fl.position.set(-10, 3, -6); pspScene.add(fl);
  const rl = new THREE.DirectionalLight(0xffeedd, 0.5); rl.position.set(3, -8, -8); pspScene.add(rl);
  const bl = new THREE.DirectionalLight(0xffffff, 0.3); bl.position.set(0, -10, 5); pspScene.add(bl);

  if (pspGLTF) {
    pspModel = pspGLTF.scene;
    const box  = new THREE.Box3().setFromObject(pspModel);
    const maxD = Math.max(...box.getSize(new THREE.Vector3()).toArray());

    const sc = PSP_TARGET_SIZE / maxD;
    pspModel.scale.setScalar(sc);
    pspModel.position.sub(box.getCenter(new THREE.Vector3()).multiplyScalar(sc));
    pspModel.rotation.set(0, 0, 0);
    pspModel.traverse(n => { if(n.isMesh){ n.castShadow = true; n.receiveShadow = true; } });
  } else {
    pspModel = null;   // sin sony_psp.glb no se dibuja la consola (ya no se fabrica una con código)
  }
  if (pspModel) {
    pspScene.add(pspModel);
    // Tamaño real de la PSP ya escalada (para encuadrarla en layoutPSP)
    const size = new THREE.Box3().setFromObject(pspModel).getSize(new THREE.Vector3());
    pspScene.userData.pspW = size.x;
    pspScene.userData.pspH = size.y;
  }

  layoutPSP();
  // Compilar los shaders ya, para que no haya tirón la primera vez que sale
  pspRenderer.compile(pspScene, pspCamera);
}

/* ═══ ENCUADRE RESPONSIVE DE LA PSP ═══
   1. Escritorio: cámara como siempre (z = 12). La pantalla HTML se pone
      con su tamaño de siempre o, en pantallas grandes, encima de la de la PSP.
   2. Pantallas medianas: la PSP entera, encajada en la ventana.
   3. Móvil / tablet: si la pantalla de la PSP quedaría ilegible, se quita
      la PSP y la info va a pantalla completa (clase .psp-fullscreen).
   La posición de la pantalla 3D (PSP_SCREEN_RECT) se proyecta a píxeles
   para que el HTML (#psp-screen) caiga justo encima. */
function layoutPSP() {
  if (!pspRenderer || !pspCamera || !DOM.viewPsp) return;
  const W = DOM.viewPsp.clientWidth;
  const H = DOM.viewPsp.clientHeight;
  if (!W || !H) return;
  pspNeedsRender = true;

  if (W !== pspLastW || H !== pspLastH) {
    pspLastW = W; pspLastH = H;
    pspRenderer.setSize(W, H, false);
  }

  // Hueco reservado abajo para el botón "Volver al menú"
  const shortLandscape = H < 520 && W > H;
  const reserve = shortLandscape ? 0 : Math.min(96, H * 0.12);
  const Ha = H - reserve;

  const pspW = pspScene.userData.pspW || PSP_TARGET_SIZE;
  const pspH = pspScene.userData.pspH || PSP_TARGET_SIZE * 0.44;
  const R = PSP_SCREEN_RECT;
  const scrW = R.x1 - R.x0;

  const tanHalf = Math.tan(THREE.MathUtils.degToRad(pspCamera.fov / 2));
  pspCamera.aspect = W / H;

  const setFullscreen = (on) => {
    pspFullscreen = on;
    document.body.classList.toggle('psp-fullscreen', on);
  };

  // Proyecta la pantalla 3D a píxeles y coloca #psp-screen encima
  const placeProjected = () => {
    pspCamera.updateMatrixWorld();
    const proj = (x, y) => {
      const v = new THREE.Vector3(x, y, R.z).project(pspCamera);
      return { x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * H };
    };
    const tl = proj(R.x0, R.y1);
    const br = proj(R.x1, R.y0);
    if (DOM.pspScreen) Object.assign(DOM.pspScreen.style, {
      left: tl.x + 'px', top: tl.y + 'px',
      width: (br.x - tl.x) + 'px', height: (br.y - tl.y) + 'px',
    });
  };

  // ── 1. ESCRITORIO: cámara como siempre (z = 12). Si la pantalla de
  //    siempre (712px) coincide con la de la PSP, se usa tal cual; en
  //    pantallas más grandes (1920, QHD, 4K) la PSP crece con la ventana y
  //    la pantalla se ajusta para seguir encajando.
  const pOrig = H / (2 * (12 - R.z) * tanHalf);
  if (!shortLandscape && pOrig * pspW <= W * 0.98 && pOrig * scrW >= PSP_MIN_SCREEN_PX) {
    setFullscreen(false);
    pspCamera.position.set(0, 0, 12);
    pspCamera.lookAt(0, 0, 0);
    pspCamera.updateProjectionMatrix();

    const w = Math.min(712, 0.58 * W);           // = width: min(712px, 58vw)
    const projW = pOrig * scrW;
    if (Math.abs(w - projW) / projW <= 0.08) {
      const h = w * 295 / 480;                   // = aspect-ratio: 480 / 295
      if (DOM.pspScreen) Object.assign(DOM.pspScreen.style, {
        left: (W - w) / 2 + 'px',
        top:  (H - h - 0.055 * H) / 2 + 'px',    // = margin-top: -5.5vh
        width: w + 'px', height: h + 'px',
      });
    } else {
      placeProjected();
    }
    return;
  }

  // ── 2. PANTALLAS MEDIANAS: la PSP entera, encajada en la ventana
  const p = Math.min(0.92 * W / pspW, 0.86 * Ha / pspH);

  // ── 3. MÓVIL / TABLET: si así la pantalla de la PSP quedaría demasiado
  //    pequeña para leer, se quita la PSP y la info va a pantalla completa
  //    (lo hace el CSS con la clase .psp-fullscreen)
  if (p * scrW < PSP_FULLSCREEN_BELOW_PX) {
    setFullscreen(true);
    if (DOM.pspScreen) Object.assign(DOM.pspScreen.style, { left: '', top: '', width: '', height: '' });
    return;
  }

  setFullscreen(false);
  const dist = H / (2 * p * tanHalf);
  const cy = -reserve / (2 * p);
  pspCamera.position.set(0, cy, R.z + dist);
  pspCamera.lookAt(0, cy, 0);
  pspCamera.updateProjectionMatrix();
  placeProjected();
}

/* ═══ PANTALLA ═══ */
function bootScreen(game) {
  updateClock();                                    // la hora, desde el principio
  if (DOM.sgBody) DOM.sgBody.scrollTop = 0;
  if (DOM.sgContent) DOM.sgContent.scrollTop = 0;   // a pantalla completa, empezar arriba

  // Siempre arrancar mostrando la portada, no la info de la vez anterior
  if (DOM.sgContent) DOM.sgContent.classList.remove('showing-info');
  if (DOM.sgScrollArrowIcon) {
    DOM.sgScrollArrowIcon.classList.add('fa-chevron-down');
    DOM.sgScrollArrowIcon.classList.remove('fa-chevron-up');
  }

  // Pantalla de carga de la PSP (solo aquí, al insertar el cartucho):
  // parpadeo de encendido y luego la barra se llena en PSP_LOAD_MS
  if (DOM.screenIdle) {
    DOM.screenIdle.style.display = 'flex';
    DOM.screenIdle.style.setProperty('--psp-load-ms', PSP_LOAD_MS + 'ms');
    DOM.screenIdle.classList.remove('loading');
    void DOM.screenIdle.offsetWidth;          // reinicia la animación de la barra
    DOM.screenIdle.classList.add('loading');
  }
  if (DOM.screenGame) DOM.screenGame.classList.remove('active');
  if (DOM.pspScreen)  DOM.pspScreen.classList.add('screen-booting');

  setTimeout(() => {
    if (DOM.pspScreen)  DOM.pspScreen.classList.remove('screen-booting');
    if (DOM.screenIdle) DOM.screenIdle.style.display = 'none';
    if (DOM.screenGame) DOM.screenGame.classList.add('active');

    if (DOM.sgBody) DOM.sgBody.style.setProperty('--game-color', game.discColor);
    if (DOM.sgTitle) DOM.sgTitle.textContent = game.title;

    if (DOM.sgGenre) {
      DOM.sgGenre.textContent = game.genre;
      DOM.sgGenre.style.color = game.accentColor;
    }

    // Título y género en la página de info (no en la portada)
    if (DOM.sgTitleInfo) DOM.sgTitleInfo.textContent = game.title;
    if (DOM.sgGenreInfo) {
      DOM.sgGenreInfo.textContent = game.genre;
      DOM.sgGenreInfo.style.color = game.accentColor;
    }

    if (DOM.sgYear) DOM.sgYear.textContent = game.year;
    if (DOM.sgDesc) renderDesc(game);
    renderGallery(game);

    // Imagen de portada — se pone como fondo del div #sg-bg-img,
    // que es el elemento que de verdad tiene el CSS de background-size:cover.
    if (DOM.sgBgImg) {
      let coverUrl = game.cover || game.bgImage || game.image || '';
      if (coverUrl.endsWith('/')) coverUrl = '';          // "cover/" sin archivo
      if (game.comingSoon && !coverUrl) coverUrl = COMING_SOON_COVER;
      // Con tráiler: solo el vídeo (sin imagen de portada). Sin tráiler: la portada.
      if (game.trailer) coverUrl = '';
      startTrailer(game);
      DOM.sgBgImg.style.backgroundImage = coverUrl ? `url('${coverUrl}')` : 'none';
    }

    // Enlaces de acción
    // (bloqueados con candado si el juego es "próximamente" o no hay enlace)
    setActionBtn(DOM.btnPlay, game.playUrl, game.comingSoon);
    setActionBtn(DOM.btnGdd,  game.gddUrl,  game.comingSoon);

    if (DOM.sgTags) {
      DOM.sgTags.innerHTML = game.tags
        .map(t => `<span class="sg-tag" style="border-color:${game.accentColor}44;color:${game.accentColor}">${t}</span>`)
        .join('');
    }

    updateClock();
  }, 300 + PSP_LOAD_MS);
}

/* ═══ TRÁILER EN LA PORTADA ═══
   El vídeo solo se descarga cuando se abre ese juego en la PSP (preload
   "none" y el src se pone al arrancar), empieza en silencio (los navegadores
   no dejan reproducir con sonido sin tocar antes) y se para al ir a la info
   o al volver al menú, para no gastar batería ni datos. */
let soundOn = false;
function setupTrailerAndGallery() {
  if (DOM.soundBtn) DOM.soundBtn.addEventListener('click', e => {
    e.stopPropagation();
    soundOn = !soundOn;
    if (DOM.heroVideo) {
      DOM.heroVideo.muted = !soundOn;
      if (soundOn) DOM.heroVideo.play().catch(() => {});
    }
    updateSoundIcon();
  });
  if (DOM.lightbox) {
    DOM.lightbox.addEventListener('click', e => {
      const act = e.target.closest('[data-lb]');
      if (act && act.dataset.lb === 'prev') return stepLightbox(-1);
      if (act && act.dataset.lb === 'next') return stepLightbox(1);
      if (!e.target.closest('img')) closeLightbox();   // fuera de la imagen o la X
    });
  }
}
function updateSoundIcon() {
  if (!DOM.soundBtn) return;
  const i = DOM.soundBtn.querySelector('i');
  if (i) i.className = 'fa-solid ' + (soundOn ? 'fa-volume-high' : 'fa-volume-xmark');
  DOM.soundBtn.setAttribute('aria-label', soundOn ? 'Quitar sonido' : 'Activar sonido');
}
function startTrailer(game) {
  const v = DOM.heroVideo;
  if (!v) return;
  const hero = DOM.sgBgImg;
  if (!game.trailer) { stopTrailer(); return; }
  v.removeAttribute('poster');
  v.muted = !soundOn;
  if (v.dataset.src !== game.trailer) {
    // .mp4 para casi todos los navegadores y, si existe, el mismo vídeo en
    // .webm de reserva (para los pocos que no leen mp4)
    v.dataset.src = game.trailer;
    const mp4 = document.createElement('source');
    mp4.src = game.trailer; mp4.type = 'video/mp4';
    const webm = document.createElement('source');
    webm.src = game.trailer.replace(/\.mp4$/i, '.webm'); webm.type = 'video/webm';
    v.replaceChildren(mp4, webm);
    v.load();
  }
  hero && hero.classList.add('has-video');
  playTrailer();
}
function playTrailer() {
  const v = DOM.heroVideo;
  if (!v || !v.dataset.src || appState !== 'psp' && appState !== 'inserting') return;
  v.play().catch(() => {});
}
function pauseTrailer() { if (DOM.heroVideo) DOM.heroVideo.pause(); }
function stopTrailer() {
  const v = DOM.heroVideo;
  if (DOM.sgBgImg) DOM.sgBgImg.classList.remove('has-video');
  if (!v) return;
  v.pause();
  if (v.dataset.src) { delete v.dataset.src; v.replaceChildren(); v.load(); }   // deja de descargar
}

/* ═══ GALERÍA DE CAPTURAS (en la info) ═══ */
let lbImages = [], lbIndex = 0;
function renderGallery(game) {
  // va al final de la descripción (así hereda su tamaño de letra y color)
  const box = DOM.sgDesc;
  if (!box) return;
  const imgs = (game.gallery || []).filter(Boolean);
  if (!imgs.length) return;
  const h = document.createElement('h3');
  h.className = 'sg-sub';
  h.textContent = 'Capturas';
  const grid = document.createElement('div');
  grid.className = 'sg-gallery-grid';
  imgs.forEach((src, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'sg-shot';
    b.setAttribute('aria-label', 'Ampliar captura ' + (i + 1));
    const im = document.createElement('img');
    im.src = src; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async';
    b.appendChild(im);
    b.addEventListener('click', () => openLightbox(imgs, i));
    grid.appendChild(b);
  });
  box.append(h, grid);
}
function openLightbox(imgs, i) {
  if (!DOM.lightbox) return;
  lbImages = imgs; lbIndex = i;
  showLightboxImage();
  DOM.lightbox.hidden = false;
  DOM.lightbox.classList.toggle('single', imgs.length < 2);
}
function showLightboxImage() {
  const img = DOM.lightbox && DOM.lightbox.querySelector('img');
  if (img) img.src = lbImages[lbIndex];
}
function stepLightbox(d) {
  if (!lbImages.length) return;
  lbIndex = (lbIndex + d + lbImages.length) % lbImages.length;
  showLightboxImage();
}
function closeLightbox() { if (DOM.lightbox) DOM.lightbox.hidden = true; }

/* Portada de los juegos "próximamente" (si no tienen una propia) */
const COMING_SOON_COVER = 'cover/Coming_soon_cover.webp';

/* Botones JUGAR / VER GDD: normales, o bloqueados con un candado cuando el
   juego aún no está listo (comingSoon) o no tiene enlace. */
function setActionBtn(btn, url, comingSoon) {
  if (!btn) return;
  const icon = btn.querySelector('.psp-icon');
  if (icon && !icon.dataset.orig) icon.dataset.orig = icon.textContent;
  const hasUrl = url && url !== '#' && !String(url).endsWith('/');
  const locked = !!comingSoon || !hasUrl;
  btn.classList.toggle('locked', locked);
  if (!btn.dataset.lockBound) {              // al pulsarlo bloqueado: tiembla
    btn.dataset.lockBound = '1';
    btn.addEventListener('click', e => {
      if (!btn.classList.contains('locked')) return;
      e.preventDefault();
      btn.classList.remove('denied'); void btn.offsetWidth; btn.classList.add('denied');
    });
  }
  if (locked) {
    btn.removeAttribute('href');
    btn.setAttribute('aria-disabled', 'true');
    btn.tabIndex = -1;
    if (icon) icon.innerHTML = '<i class="fa-solid fa-lock"></i>';
  } else {
    btn.href = url;
    btn.removeAttribute('aria-disabled');
    btn.removeAttribute('tabindex');
    if (icon) icon.textContent = icon.dataset.orig;
  }
}

/* Descripción del juego en la pantalla de la PSP: párrafos, características
   (si las hay) y "Mi papel". Se crea con elementos de texto, sin innerHTML. */
function renderDesc(game) {
  const el = DOM.sgDesc;
  const make = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const list = (items, withTitles) => {
    const ul = make('ul', 'sg-list');
    items.forEach(it => {
      const li = make('li');
      if (withTitles) {
        li.appendChild(make('strong', null, it[0] + ': '));
        li.appendChild(document.createTextNode(it[1]));
      } else {
        li.textContent = it;
      }
      ul.appendChild(li);
    });
    return ul;
  };

  el.style.setProperty('--accent', game.accentColor);
  const parts = [];
  const clean = arr => (Array.isArray(arr) ? arr : [arr]).filter(t => t && String(t).trim());
  const paras = clean(game.desc);
  const roles = clean(game.role);

  if (game.comingSoon) {
    // aviso de "próximamente" arriba de la descripción
    const box = make('div', 'sg-soon');
    box.appendChild(make('span', 'sg-soon-badge', 'PRÓXIMAMENTE'));
    box.appendChild(make('p', null, paras.length
      ? 'Este proyecto está en desarrollo. Pronto habrá más contenido.'
      : 'Este proyecto está en desarrollo. Más contenido próximamente.'));
    parts.push(box);
  }
  paras.forEach(t => parts.push(make('p', null, t)));

  if (game.features && game.features.length) {
    parts.push(make('h3', 'sg-sub', 'Características principales'));
    parts.push(list(game.features, true));
  }
  if (roles.length) {
    const h = make('h3', 'sg-sub', 'Mi papel');
    if (game.roleTitle) h.appendChild(make('span', 'sg-sub-role', ' · ' + game.roleTitle));
    parts.push(h);
    parts.push(list(roles, false));
  }
  el.replaceChildren(...parts);
  if (DOM.sgInfoPage) DOM.sgInfoPage.scrollTop = 0;
}

/* Hora real del dispositivo en la barra de arriba de la PSP. Se pone nada
   más arrancar la PSP y se actualiza justo al cambiar cada minuto. */
function updateClock() {
  if (clockTimer) clearTimeout(clockTimer);
  const el = DOM.sgTime || document.getElementById('sg-time');
  const n = new Date();
  if (el) el.textContent = String(n.getHours()).padStart(2,'0') + ':' + String(n.getMinutes()).padStart(2,'0');
  if (appState === 'psp' || appState === 'inserting') {
    clockTimer = setTimeout(updateClock, 60000 - (n.getSeconds() * 1000 + n.getMilliseconds()) + 50);
  }
}

/* ═══ PANTALLA DE INICIO ═══
   1. Al principio solo se ve el fondo y la palanca (arriba a la derecha).
   2. Al tirar de la palanca caen los textos: primero "portfolio" y luego
      "game design" encima. Volver a tirar no hace nada.
   3. Cuando "game design" termina de caer, la pantalla se abre por la mitad
      (en horizontal): la mitad de arriba sube con "game design" y la palanca,
      la de abajo baja con "portfolio", y detrás aparecen los discos.
      Ya no hace falta deslizar: todo empieza con la palanca. */
const introEl  = document.getElementById('intro');
const leverEl  = document.getElementById('intro-lever');
let introOpen  = !!introEl;
let introStage = 'idle';       // 'idle' → 'dropping' → 'landed'
let appReady = false;          // true cuando los modelos 3D ya han cargado
let introWantsClose = false;   // se pidió pasar antes de terminar de cargar

/* tiempos de la caída (ms) — cámbialos aquí si quieres que vaya más rápido o lento */
const LEVER_TO_DROP_MS = 380;  // desde el clic hasta que empieza a caer "portfolio"
const DROP_MS          = 900;  // lo que dura cada caída
const DROP_GAP_MS      = 650;  // cuánto después cae "game design"
const DROP_IMPACT      = 0.55; // momento del golpe dentro de la caída (55%, como en el CSS)
const LOGO_SQUASH_AT   = 0.47; // cuándo empieza a aplastarse el logo (un poco antes del golpe)
const SPLIT_DELAY_MS   = 450;  // pausa entre que cae "game design" y se abre la pantalla
const SPLIT_MS         = 1600; // lo que tarda en abrirse (lo más largo del CSS, 1.4s, con margen)

function closeIntro() {
  if (!introOpen || introStage !== 'landed') return;   // sin textos no se pasa
  if (!appReady) {             // aún cargando: pasa en cuanto termine
    introWantsClose = true;
    if (introEl) introEl.classList.add('waiting');
    return;
  }
  introOpen = false;
  introEl.classList.add('split');            // se abre por la mitad (CSS)
  setTimeout(() => { introEl.hidden = true; }, SPLIT_MS + 100);
}

function introReady() {
  appReady = true;
  if (introEl) introEl.classList.add('ready');   // oculta la barra fina de carga
  if (introWantsClose) closeIntro();
  if (!introEl) introOpen = false;
}

function introShake() {
  if (!introEl) return;
  introEl.querySelectorAll('.intro-bg').forEach(bg => {   // las dos mitades
    bg.classList.remove('shake');
    void bg.offsetWidth;
    bg.classList.add('shake');
  });
}

function dropPiece(piece, onImpact, onLanded) {
  if (!piece) { onImpact && onImpact(); onLanded && onLanded(); return; }
  piece.style.setProperty('--drop-ms', DROP_MS + 'ms');
  piece.classList.add('drop');
  setTimeout(() => { onImpact && onImpact(); }, DROP_MS * DROP_IMPACT);
  setTimeout(() => {
    piece.classList.remove('drop');
    piece.classList.add('landed');
    onLanded && onLanded();
  }, DROP_MS);
}

function pullLever() {
  if (introStage !== 'idle') return;          // segunda vez: no pasa nada
  introStage = 'dropping';
  if (leverEl) {
    leverEl.classList.add('pulled');
    leverEl.setAttribute('aria-disabled', 'true');
  }
  const pieceP = introEl.querySelector('.intro-piece-portfolio');
  const pieceG = introEl.querySelector('.intro-piece-game');
  const landed = () => {
    introStage = 'landed';
    setTimeout(closeIntro, SPLIT_DELAY_MS);   // y se abre la pantalla sola
  };
  const logo = introEl.querySelector('.intro-logo');

  // sin animaciones (preferencia del sistema): aparecen ya colocados
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) {
    [pieceP, pieceG].forEach(p => p && p.classList.add('landed'));
    if (logo) logo.classList.add('gone');
    landed();
    return;
  }

  setTimeout(() => dropPiece(pieceP, introShake), LEVER_TO_DROP_MS);
  // el logo se aplasta justo cuando "portfolio" le llega encima
  if (logo) setTimeout(() => logo.classList.add('squash'),
                       LEVER_TO_DROP_MS + DROP_MS * LOGO_SQUASH_AT);
  setTimeout(() => dropPiece(pieceG, () => {
    introShake();
    if (pieceP) {                              // "portfolio" se hunde con el golpe
      pieceP.classList.remove('hit');
      void pieceP.offsetWidth;
      pieceP.classList.add('hit');
      setTimeout(() => pieceP.classList.remove('hit'), 450);
    }
  }, landed), LEVER_TO_DROP_MS + DROP_GAP_MS);
}

/* Tus SVG (game_Design.svg y PORTFOLIO.svg) se meten dentro de la página:
   como <img> el navegador no deja que un SVG cargue su fuente, y el texto
   saldría con otra letra. Dentro de la página usan Pixelify Sans, que ya
   carga index.html. Se quita su <style> para que no cambie la fuente del
   resto de la web. Si algo falla (p. ej. abriendo el archivo sin
   servidor), se quedan como <img>. */
document.querySelectorAll('#intro img.intro-svg').forEach(img => {
  fetch(img.getAttribute('src'))
    .then(r => r.ok ? r.text() : Promise.reject())
    .then(txt => {
      const doc = new DOMParser().parseFromString(txt, 'image/svg+xml');
      const svg = doc.documentElement;
      if (!svg || svg.nodeName.toLowerCase() !== 'svg') return;
      svg.querySelectorAll('style').forEach(st => st.remove());
      // filtro retro (definido en index.html, #retroFx) aplicado por dentro:
      // así se calcula una vez y el movimiento no lo vuelve a recalcular
      const fx = doc.createElementNS('http://www.w3.org/2000/svg', 'g');
      fx.setAttribute('filter', 'url(#retroFx)');
      while (svg.firstChild) fx.appendChild(svg.firstChild);
      svg.appendChild(fx);
      svg.removeAttribute('width');
      svg.removeAttribute('height');
      svg.setAttribute('class', img.className);
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      img.replaceWith(document.importNode(svg, true));
    })
    .catch(() => {});
});

if (introEl) {
  // ya no se pasa con scroll / deslizar / clic: solo con la palanca

  // Golpear el logo: al clicarlo / tocarlo se encoge con el golpe y suelta
  // partículas pixeladas. Deja de funcionar cuando "portfolio" lo aplasta.
  const logoEl = introEl.querySelector('.intro-logo');
  const SPARK_COLORS = ['#ffffff', '#b32a2e', '#ffffff', '#212222', '#ffffff', '#b32a2e'];
  // al terminar el golpe, vuelve el saltito de siempre
  const logoImg = logoEl && logoEl.querySelector('img');
  if (logoImg) logoImg.addEventListener('animationend', e => {
    if (e.animationName === 'logoHit') logoImg.classList.remove('hit');
  });
  if (logoEl) logoEl.addEventListener('pointerdown', e => {
    if (logoEl.classList.contains('squash') || logoEl.classList.contains('gone')) return;
    const img = logoEl.querySelector('img');
    if (img) { img.classList.remove('hit'); void img.offsetWidth; img.classList.add('hit'); }

    // las partículas salen desde donde se ha clicado
    const r = logoEl.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width * 100;
    const py = (e.clientY - r.top) / r.height * 100;
    const N = 12;                                  // número de partículas
    for (let i = 0; i < N; i++) {
      const s = document.createElement('span');
      s.className = 'logo-spark';
      const ang  = (i / N) * Math.PI * 2 + Math.random() * 0.6;
      const dist = r.width * (0.5 + Math.random() * 0.45);   // hasta dónde llegan
      s.style.left = px + '%';
      s.style.top  = py + '%';
      s.style.setProperty('--dx', Math.round(Math.cos(ang) * dist) + 'px');
      s.style.setProperty('--dy', Math.round(Math.sin(ang) * dist) + 'px');
      s.style.setProperty('--fall', Math.round(r.width * (0.15 + Math.random() * 0.15)) + 'px'); // gravedad
      s.style.setProperty('--rot', Math.round((Math.random() * 2 - 1) * 180) + 'deg');
      s.style.setProperty('--c', SPARK_COLORS[i % SPARK_COLORS.length]);
      s.style.setProperty('--t', (0.55 + Math.random() * 0.3).toFixed(2) + 's');
      s.addEventListener('animationend', () => s.remove());
      logoEl.appendChild(s);
    }
  });
  if (leverEl) leverEl.addEventListener('click', e => { e.stopPropagation(); pullLever(); });
}

/* ═══ EVENTOS ═══ */
document.getElementById('arr-left').onclick   = () => navigate(-1);
document.getElementById('arr-right').onclick  = () => navigate(1);
document.getElementById('btn-insert').onclick = startInsert;
document.getElementById('btn-back').onclick   = goBack;

window.addEventListener('keydown', e => {
  if (introOpen) {
    if (['ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) {
      e.preventDefault();
      // espacio / Enter tiran de la palanca (lo demás pasa solo)
      if (introStage === 'idle' && (e.key === ' ' || e.key === 'Enter')) pullLever();
    }
    return;
  }
  if(e.key==='ArrowLeft')  navigate(-1);
  if(e.key==='ArrowRight') navigate(1);
  // Si el foco está en un botón/enlace, Enter ya lo pulsa el navegador.
  // Antes, Enter sobre una flecha cambiaba de juego Y además insertaba.
  const onControl = e.target.closest && e.target.closest('button, a');
  if(e.key==='Enter'  && appState==='carousel' && !onControl) startInsert();
  if (DOM.lightbox && !DOM.lightbox.hidden) {          // imagen ampliada abierta
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
    return;
  }
  if(e.key==='Escape' && appState==='psp')      goBack();
});

let resizeRaf = 0;
window.addEventListener('resize', () => {
  cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(() => {
    if (!DOM.carouselTrack) return;   // todavía cargando
    measureItemWidth();
    if (appState === 'carousel') {
      trackOffset = centeredOffset(0);       // el carrusel no se mueve: se mueven los discos
      applyTrackTransform(trackOffset);
    }
    layoutPSP();
  });
});

let tx = null;
document.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, {passive:true});
document.addEventListener('touchend', e => {
  if(tx === null) return;
  if(introOpen) { tx = null; return; }   // en la pantalla de inicio no se mueve el carrusel
  const dx = e.changedTouches[0].clientX - tx; tx = null;
  if(Math.abs(dx) > 50) navigate(dx < 0 ? 1 : -1);
});

/* ═══ ANIMATION LOOP ═══ */
let time = 0;
const clock = new THREE.Clock();

let introFirstFrame = true;
function animLoop() {
  requestAnimationFrame(animLoop);
  const dt = Math.min(clock.getDelta(), 0.05);
  time += dt;

  // Con la pantalla de inicio delante no se ve nada de esto: se dibuja una
  // vez (para que esté listo) y luego se pausa hasta que se cierre.
  if (introOpen && !introFirstFrame) return;
  introFirstFrame = false;

  // Con la PSP en pantalla el carrusel está oculto: no hace falta mover ni
  // dibujar los discos (eran hasta 7 dibujos 3D por fotograma sin verse)
  const carouselHidden = appState === 'psp';

  if (appState === 'carousel' || appState === 'inserting') {
    curPos += (targetPos - curPos) * 0.1;
    if (Math.abs(targetPos - curPos) < 0.0005) curPos = targetPos;
  }

  if (!carouselHidden) updateScales();

  if (!carouselHidden) umdScenes.forEach((s, i) => {
    const isCenter = i === currentIdx;

    const isInsertingThisScene = insertingScene === s && appState !== 'carousel';
    if (!isInsertingThisScene) {
      s.scale      = s.scale      + ((s.targetScale      ?? 1) - s.scale)      * 0.1;
      s.opacity    = s.opacity    + ((s.targetOpacity    ?? 1) - s.opacity)    * 0.1;
      s.sideOffset = (s.sideOffset ?? 0) + ((s.targetSideOffset ?? 0) - (s.sideOffset ?? 0)) * 0.1;
      // Solo se toca el estilo si ha cambiado (redondeado): cuando el disco
      // ya está quieto, el navegador no tiene que recalcular nada
      // posición en bucle: cada disco a su distancia más corta del centro
      const slot  = wrapDelta(i - curPos, GAMES.length);
      const shift = (slot - i) * ITEM_W;
      const tf = `translateX(${shift.toFixed(1)}px) scale(${s.scale.toFixed(4)}) translateX(${s.sideOffset.toFixed(2)}px)`;
      const op = s.opacity.toFixed(3);
      if (tf !== s.lastTf) { s.item.style.transform = tf; s.lastTf = tf; }
      if (op !== s.lastOp) { s.item.style.opacity = op; s.lastOp = op; }
    }

    const isHidden = s.opacity < 0.01 && (s.targetOpacity ?? 0) < 0.01;
    if (isHidden || !s.mesh) return;      // oculto o sin modelo: no se dibuja

    const wobbleY = isCenter ? Math.sin(time * 0.7) * 0.07 : (wrapDelta(i - currentIdx, GAMES.length) < 0 ? 0.1 : -0.1);
    const wobbleX = isCenter ? Math.sin(time * 0.45) * 0.04 : 0;
    s.mesh.rotation.y += (s.baseRotY + wobbleY - s.mesh.rotation.y) * 0.05;
    s.mesh.rotation.x += (s.baseRotX + wobbleX - s.mesh.rotation.x) * 0.05;

    if (isCenter) s.mesh.position.y = Math.sin(time * 1.4) * 0.07;
    else          s.mesh.position.y += (0 - s.mesh.position.y) * 0.05;

    const w = s.item.clientWidth  || 280;
    // A 280px queda igual que antes (280 - 18 = 262); en discos más pequeños
    // (móvil) se resta en proporción para que no salgan más estirados
    const h = Math.max(Math.round((s.item.clientHeight || 280) * 262 / 280), 80);
    if (s.lastW !== w || s.lastH !== h) {
      s.lastW = w;
      s.lastH = h;
      s.renderer.setSize(w, h, false);
      s.camera.aspect = w / h;
      s.camera.updateProjectionMatrix();
    }
    s.renderer.render(s.scene, s.camera);
  });

  if (insertAnimPlaying && activeInsertAnim) {
    // Se guarda en una variable: mixer.update() puede lanzar el aviso de
    // "animación terminada", que pone activeInsertAnim a null, y la línea
    // siguiente daba error (Cannot read properties of null)
    const anim = activeInsertAnim;
    anim.mixer.update(dt);
    anim.renderer.render(anim.scene, anim.camera);
  }

  // La PSP solo se dibuja cuando se ve (o está entrando/saliendo).
  // El tamaño lo gestiona layoutPSP() al redimensionar; antes se
  // comparaba con devicePixelRatio sin limitar y en móviles con DPR 3
  // se recreaba el buffer en CADA frame.
  // La PSP no se mueve (lo que entra deslizando es el canvas, con CSS), así
  // que basta con dibujarla una vez y al cambiar el tamaño de la ventana.
  // Antes se dibujaba 60 veces por segundo, con sombras, sin cambiar nada.
  if (pspRenderer && pspModel && appState !== 'carousel' && !pspFullscreen && pspNeedsRender) {
    pspRenderer.render(pspScene, pspCamera);
    pspNeedsRender = false;
  }
}
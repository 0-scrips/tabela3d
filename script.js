const container = document.getElementById("lista-elementos");
const simboloTopo = document.getElementById("simbolo-topo");
const tituloElemento = document.getElementById("titulo-elemento");
const containerFundamentos = document.getElementById("fundamentos-atomicos");
const containerUsos = document.getElementById("usos-notaveis");
const canvasEspectro = document.getElementById("canvas-espectro");
const ctxEspectro = canvasEspectro.getContext("2d");

// Elementos do Modal de Fundamentos Atômicos
const modalConceito = document.getElementById("modal-conceito");
const modalTitulo = document.getElementById("modal-titulo");
const modalDescricao = document.getElementById("modal-descricao");
const modalBtnFechar = document.getElementById("modal-fechar");

// Relógio no Canto Superior Direito
const elementoRelogio = document.getElementById("relogio-digital");

function atualizarRelogio() {
  if (!elementoRelogio) return;
  const agora = new Date();
  const horas = String(agora.getHours()).padStart(2, "0");
  const minutos = String(agora.getMinutes()).padStart(2, "0");
  const segundos = String(agora.getSeconds()).padStart(2, "0");
  elementoRelogio.textContent = `${horas}:${minutos}:${segundos}`;
}

atualizarRelogio();
setInterval(atualizarRelogio, 1000);

// Dicionário de definições dos termos de Fundamentos Atômicos
const dicionarioFundamentos = {
  numeroAtomico: {
    titulo: "Nº ATÔMICO",
    texto:
      "É a quantidade de prótons que existem no núcleo de um átomo. Funciona como a carteira de identidade do elemento químico, pois nenhum elemento diferente possui o mesmo número de prótons."
  },
  neutrons: {
    titulo: "NÊUTRONS",
    texto:
      "Partículas subatômicas sem carga elétrica localizadas no núcleo atômico. Atuam por meio da força nuclear forte para estabilizar o núcleo, impedindo que a repulsão eletrostática entre os prótons positivos o desintegre."
  },
  massaAtomica: {
    titulo: "MASSA ATÔMICA",
    texto:
      "É a massa média ponderada dos átomos de um elemento químico (expressa em unidades de massa atômica, u), determinada principalmente pela soma de prótons e nêutrons presentes no núcleo."
  },
  valencia: {
    titulo: "VALÊNCIA",
    texto:
      "Indica a quantidade de elétrons presentes na camada mais externa (camada de valência) do átomo. Esses elétrons determinam como o elemento realiza ligações químicas e interage com outros átomos."
  },
  camadas: {
    titulo: "CAMADAS",
    texto:
      "Representa os níveis de energia (orbitais ou camadas eletrônicas K, L, M, N, O, P, Q) ao redor do núcleo e a distribuição exata de elétrons que viajam em cada uma dessas camadas."
  },
  classificacao: {
    titulo: "CLASSIFICAÇÃO",
    texto:
      "Agrupa os elementos na tabela periódica conforme suas propriedades físicas, químicas e configuração eletrônica semelhantes (como Metais Alcalinos, Metais de Transição, Lantanídeos, Actinídeos, Halogênios e Gases Nobres)."
  }
};

function abrirModalConceito(chave) {
  const item = dicionarioFundamentos[chave];
  if (!item) return;
  modalTitulo.textContent = item.titulo;
  modalDescricao.textContent = item.texto;
  modalConceito.classList.remove("oculto");
}

function fecharModalConceito() {
  modalConceito.classList.add("oculto");
}

modalBtnFechar.addEventListener("click", fecharModalConceito);
modalConceito.addEventListener("click", (evento) => {
  if (evento.target === modalConceito) {
    fecharModalConceito();
  }
});
window.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    fecharModalConceito();
  }
});

const espectrosEspecificos = {
  1: [410.2, 434.0, 486.1, 656.3], // Série de Balmer do Hidrogênio
  2: [402.6, 447.1, 471.3, 501.6, 587.6, 667.8, 706.5], // Hélio
  3: [413.2, 460.3, 610.4, 670.8] // Lítio
};

function obterComprimentosOnda(el) {
  if (espectrosEspecificos[el.numeroAtomico]) {
    return espectrosEspecificos[el.numeroAtomico];
  }
  const linhas = [];
  const qtdLinhas = 4 + (el.numeroAtomico % 6);
  let semente = el.numeroAtomico * 137 + el.eletronsValencia * 31;
  for (let i = 0; i < qtdLinhas; i++) {
    semente = (semente * 1664525 + 1013904223) % 4294967296;
    const nm = 390 + (semente / 4294967296) * 345; // Entre 390nm e 735nm
    linhas.push(nm);
  }
  return linhas.sort((a, b) => a - b);
}

function corPorComprimentoOnda(nm) {
  if (nm < 435) return { cor: "#c084fc", brilho: "#a855f7" }; // Violeta / Roxo
  if (nm < 480) return { cor: "#60a5fa", brilho: "#3b82f6" }; // Azul
  if (nm < 510) return { cor: "#38bdf8", brilho: "#06b6d4" }; // Ciano
  if (nm < 565) return { cor: "#4ade80", brilho: "#22c55e" }; // Verde
  if (nm < 595) return { cor: "#fde047", brilho: "#eab308" }; // Amarelo
  if (nm < 630) return { cor: "#fb923c", brilho: "#f97316" }; // Laranja
  return { cor: "#f87171", brilho: "#ef4444" }; // Vermelho
}

function desenharEspectro(el) {
  const largura = canvasEspectro.width;
  const altura = canvasEspectro.height;

  ctxEspectro.clearRect(0, 0, largura, altura);

  // Fundo com gradiente escuro indo do roxo ao vermelho profundo
  const gradienteFundo = ctxEspectro.createLinearGradient(0, 0, largura, 0);
  gradienteFundo.addColorStop(0.0, "#1c0933"); // Roxo escuro
  gradienteFundo.addColorStop(0.25, "#0d1638"); // Índigo / Azul escuro
  gradienteFundo.addColorStop(0.5, "#092226"); // Ciano / Verde muito escuro
  gradienteFundo.addColorStop(0.75, "#2b1608"); // Âmbar escuro
  gradienteFundo.addColorStop(1.0, "#38080e"); // Vermelho profundo

  ctxEspectro.fillStyle = gradienteFundo;
  ctxEspectro.fillRect(0, 0, largura, altura);

  // Grade sutil de fundo para estética científica
  ctxEspectro.strokeStyle = "rgba(255, 255, 255, 0.05)";
  ctxEspectro.lineWidth = 1;
  for (let x = 32; x < largura; x += 32) {
    ctxEspectro.beginPath();
    ctxEspectro.moveTo(x, 0);
    ctxEspectro.lineTo(x, altura);
    ctxEspectro.stroke();
  }

  // Linhas verticais brilhantes representando os comprimentos de onda do elemento
  const ondas = obterComprimentosOnda(el);
  ondas.forEach((nm, idx) => {
    const proporcao = (nm - 380) / (750 - 380);
    const x = Math.max(4, Math.min(largura - 4, proporcao * largura));
    const { cor, brilho } = corPorComprimentoOnda(nm);

    ctxEspectro.save();
    // Halo luminoso da linha espectral
    ctxEspectro.shadowColor = brilho;
    ctxEspectro.shadowBlur = 10;
    ctxEspectro.strokeStyle = cor;
    ctxEspectro.lineWidth = idx % 2 === 0 ? 2.2 : 1.5;

    ctxEspectro.beginPath();
    ctxEspectro.moveTo(x, 2);
    ctxEspectro.lineTo(x, altura - 2);
    ctxEspectro.stroke();

    // Núcleo branco/brilhante no centro da linha
    ctxEspectro.shadowBlur = 4;
    ctxEspectro.strokeStyle = "#ffffff";
    ctxEspectro.lineWidth = 0.8;
    ctxEspectro.beginPath();
    ctxEspectro.moveTo(x, 4);
    ctxEspectro.lineTo(x, altura - 4);
    ctxEspectro.stroke();
    ctxEspectro.restore();
  });
}

function obterSerieQuimica(el) {
  if (el.linha === 9) return "Lantanídeo";
  if (el.linha === 10) return "Actinídeo";
  if (el.coluna === 18) return "Gás Nobre";
  if (el.coluna === 1 && el.numeroAtomico > 1) return "Metal Alcalino";
  if (el.coluna === 2) return "Alcalinoterroso";
  if (el.coluna === 17) return "Halogênio";
  if (el.coluna >= 3 && el.coluna <= 12) return "Metal de Transição";
  return "Elemento Representativo";
}

function obterUsosElemento(el) {
  if (Array.isArray(el.usosNotaveis) && el.usosNotaveis.length > 0) {
    return el.usosNotaveis;
  }
  return [];
}

// Configuração da Cena Three.js
const container3D = document.getElementById("cena-3d");
const scene = new THREE.Scene();
scene.background = new THREE.Color("#02050d");

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.toneMapping = THREE.ReinhardToneMapping;
renderer.toneMappingExposure = 1.2;
container3D.appendChild(renderer.domElement);

// Configuração do EffectComposer com UnrealBloomPass
const renderScene = new THREE.RenderPass(scene, camera);
const bloomPass = new THREE.UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  2.2,  // strength (força do brilho neon)
  0.55, // radius
  0.1   // threshold (mantém o fundo escuro sem estourar)
);

const composer = new THREE.EffectComposer(renderer);
composer.addPass(renderScene);
composer.addPass(bloomPass);

// Iluminação ambiente suave
const ambientLight = new THREE.AmbientLight(0x0f172a, 0.8);
scene.add(ambientLight);

// Aglomerado central matematicamente preciso usando THREE.InstancedMesh (prótons e nêutrons)
const grupoNucleo = new THREE.Group();
scene.add(grupoNucleo);

// Prótons: material emissivo brilhante
const materialProton = new THREE.MeshStandardMaterial({
  color: 0x38f8ff,
  emissive: 0x00d2ff,
  emissiveIntensity: 2.2,
  roughness: 0.15,
  metalness: 0.1
});

// Nêutrons: material ligeiramente mais opaco/fosco e menos emissivo
const materialNeutron = new THREE.MeshStandardMaterial({
  color: 0x06133b,
  emissive: 0x0b2480,
  emissiveIntensity: 0.25,
  roughness: 0.7,
  metalness: 0.2
});

const geometriaParticula = new THREE.SphereGeometry(0.28, 20, 20);
const dummyNucleo = new THREE.Object3D();

let instancedProtons = null;
let instancedNeutrons = null;
const dadosProtons = [];
const dadosNeutrons = [];

function reconstruirNucleo(qtdProtons, qtdNeutrons) {
  if (instancedProtons) {
    grupoNucleo.remove(instancedProtons);
    instancedProtons.dispose();
    instancedProtons = null;
  }
  if (instancedNeutrons) {
    grupoNucleo.remove(instancedNeutrons);
    instancedNeutrons.dispose();
    instancedNeutrons = null;
  }

  dadosProtons.length = 0;
  dadosNeutrons.length = 0;

  const totalParticulas = qtdProtons + qtdNeutrons;

  // Escala e raio do aglomerado proporcional à quantidade de partículas (1 a ~300)
  const escalaParticula =
    totalParticulas === 1
      ? 1.0
      : Math.max(0.52, 0.95 / Math.pow(totalParticulas, 0.12));
  const raioMaximoNucleo =
    totalParticulas === 1
      ? 0
      : 0.25 * Math.cbrt(totalParticulas);

  instancedProtons = new THREE.InstancedMesh(
    geometriaParticula,
    materialProton,
    qtdProtons
  );
  grupoNucleo.add(instancedProtons);

  if (qtdNeutrons > 0) {
    instancedNeutrons = new THREE.InstancedMesh(
      geometriaParticula,
      materialNeutron,
      qtdNeutrons
    );
    grupoNucleo.add(instancedNeutrons);
  }

  let indiceProton = 0;
  let indiceNeutron = 0;
  let acumuladorProtons = 0;
  const razaoProton = qtdProtons / totalParticulas;

  for (let i = 0; i < totalParticulas; i++) {
    let x = 0;
    let y = 0;
    let z = 0;

    if (totalParticulas > 1 && i > 0) {
      // Distribuição volumétrica esférica (espiral áurea 3D em camadas radiais)
      const fracao = (i + 0.5) / totalParticulas;
      const raio = raioMaximoNucleo * Math.cbrt(fracao);
      const phi = Math.acos(1 - 2 * fracao);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      x = Math.cos(theta) * Math.sin(phi) * raio;
      y = Math.sin(theta) * Math.sin(phi) * raio;
      z = Math.cos(phi) * raio;
    }

    const posBase = new THREE.Vector3(x, y, z);
    const fase = i * 0.65;

    dummyNucleo.position.copy(posBase);
    dummyNucleo.scale.setScalar(escalaParticula);
    dummyNucleo.updateMatrix();

    // Intercala prótons e nêutrons proporcionalmente mantendo a contagem exata de cada um
    acumuladorProtons += razaoProton;
    const deveSerProton =
      (acumuladorProtons >= indiceProton + 0.5 && indiceProton < qtdProtons) ||
      indiceNeutron >= qtdNeutrons;

    if (deveSerProton) {
      instancedProtons.setMatrixAt(indiceProton, dummyNucleo.matrix);
      dadosProtons.push({ posBase, escala: escalaParticula, fase });
      indiceProton++;
    } else {
      instancedNeutrons.setMatrixAt(indiceNeutron, dummyNucleo.matrix);
      dadosNeutrons.push({ posBase, escala: escalaParticula, fase });
      indiceNeutron++;
    }
  }

  instancedProtons.instanceMatrix.needsUpdate = true;
  if (instancedNeutrons) {
    instancedNeutrons.instanceMatrix.needsUpdate = true;
  }

  // Retorna o raio externo real ocupado pelo núcleo
  return raioMaximoNucleo + 0.28 * escalaParticula;
}

// Luz pulsante no centro
const luzNucleo = new THREE.PointLight(0x00d2ff, 3.0, 25);
luzNucleo.position.set(0, 0, 0);
scene.add(luzNucleo);

// Luz direcional auxiliar para dar volume às partículas
const luzDirecional = new THREE.PointLight(0x60a5fa, 1.5, 30);
luzDirecional.position.set(5, 5, 5);
scene.add(luzDirecional);

// Materiais e grupo para os orbitais dinâmicos baseados na distribuição eletrônica
const grupoSistemaOrbital = new THREE.Group();
scene.add(grupoSistemaOrbital);

const materialAnel = new THREE.MeshPhysicalMaterial({
  color: 0x38bdf8,
  emissive: 0x0284c7,
  emissiveIntensity: 0.35,
  transparent: true,
  opacity: 0.45,
  roughness: 0.15,
  metalness: 0.25,
  clearcoat: 1.0,
  clearcoatRoughness: 0.1,
  depthWrite: false
});

const geometriaEletron = new THREE.SphereGeometry(0.11, 24, 24);
const materialEletron = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  emissive: 0xe0f2fe,
  emissiveIntensity: 1.6,
  roughness: 0.1
});

const eletronOrbitais = [];
let raioAtomoAtual = 2.0;
let raioCamera = 6.5;
let raioCameraAlvo = 6.5;
let centroFocoY = -0.35;
let centroFocoYAlvo = -0.35;

/**
 * Calcula e ajusta automaticamente o zoom (distância da câmera) e o foco vertical
 * para que o átomo inteiro (de 1 a 7 anéis e 1 a ~300 partículas) fique
 * perfeitamente enquadrado na área central livre da tela.
 */
function ajustarZoomCamera(raioTotalAtomo) {
  raioAtomoAtual = raioTotalAtomo;

  const fovRad = THREE.MathUtils.degToRad(camera.fov);
  const metadeFovVertical = fovRad / 2;
  const metadeFovHorizontal = Math.atan(Math.tan(metadeFovVertical) * camera.aspect);

  // Fração útil central da tela descontando o cabeçalho superior, a tabela inferior e os painéis laterais
  const fracaoVerticalLivre = 0.46;
  const fracaoHorizontalLivre = Math.min(0.65, Math.max(0.35, (window.innerWidth - 620) / window.innerWidth));

  const distanciaVertical = (raioTotalAtomo / fracaoVerticalLivre) / Math.tan(metadeFovVertical);
  const distanciaHorizontal = (raioTotalAtomo / fracaoHorizontalLivre) / Math.tan(metadeFovHorizontal);

  raioCameraAlvo = Math.max(distanciaVertical, distanciaHorizontal) * 1.08;

  // Desloca levemente o ponto de interesse para compensar a altura da tabela periódica na base
  centroFocoYAlvo = -raioTotalAtomo * 0.22;
}

// Inclinações predefinidas para até 7 camadas eletrônicas (K, L, M, N, O, P, Q)
const inclinacoesCamadas = [
  { rotX: Math.PI / 3.0, rotY: Math.PI / 6.0, rotZ: 0 },
  { rotX: -Math.PI / 3.0, rotY: Math.PI / 4.0, rotZ: Math.PI / 8 },
  { rotX: Math.PI / 2.2, rotY: -Math.PI / 3.0, rotZ: -Math.PI / 6 },
  { rotX: -Math.PI / 2.5, rotY: -Math.PI / 5.0, rotZ: Math.PI / 4 },
  { rotX: Math.PI / 4.2, rotY: Math.PI / 2.4, rotZ: -Math.PI / 5 },
  { rotX: -Math.PI / 3.6, rotY: Math.PI / 1.8, rotZ: Math.PI / 3 },
  { rotX: Math.PI / 1.9, rotY: -Math.PI / 4.5, rotZ: Math.PI / 7 }
];

function reconstruirOrbitais(distribuicao = [1], raioExternoNucleo = 0.3) {
  // Limpa anéis e elétrons anteriores da cena
  while (grupoSistemaOrbital.children.length > 0) {
    const grupoCamada = grupoSistemaOrbital.children[0];
    grupoCamada.children.forEach((obj) => {
      if (obj.geometry && obj.geometry !== geometriaEletron) {
        obj.geometry.dispose();
      }
    });
    grupoSistemaOrbital.remove(grupoCamada);
  }
  eletronOrbitais.length = 0;

  const raioPrimeiraCamada = Math.max(1.5, raioExternoNucleo + 0.9);
  const espacamentoCamadas = 0.68;
  let maiorRaioOrbital = raioPrimeiraCamada;

  // Gera exatamente o mesmo número de anéis que o tamanho do array distribuicaoEletronica
  distribuicao.forEach((qtdEletrons, indiceCamada) => {
    // Raio progressivamente maior para cada camada a partir do raio do núcleo
    const raioCamada = raioPrimeiraCamada + indiceCamada * espacamentoCamadas;
    maiorRaioOrbital = raioCamada;
    const inclinacao = inclinacoesCamadas[indiceCamada % inclinacoesCamadas.length];

    const grupoOrbital = new THREE.Group();
    grupoOrbital.rotation.x = inclinacao.rotX;
    grupoOrbital.rotation.y = inclinacao.rotY;
    grupoOrbital.rotation.z = inclinacao.rotZ;
    grupoSistemaOrbital.add(grupoOrbital);

    // Anel tridimensional correspondente à camada
    const geometriaAnel = new THREE.TorusGeometry(raioCamada, 0.048, 24, 128);
    const anel = new THREE.Mesh(geometriaAnel, materialAnel);
    grupoOrbital.add(anel);

    // Velocidade angular da camada (camadas internas mais rápidas, alternando sentido)
    const sentido = indiceCamada % 2 === 0 ? 1 : -1;
    const velocidadeCamada = (1.45 - indiceCamada * 0.14) * sentido;

    // Adiciona o número exato de esferas (elétrons) viajando neste anel
    for (let e = 0; e < qtdEletrons; e++) {
      const anguloInicial = (e / qtdEletrons) * Math.PI * 2;
      const eletron = new THREE.Mesh(geometriaEletron, materialEletron);
      eletron.position.x = Math.cos(anguloInicial) * raioCamada;
      eletron.position.y = Math.sin(anguloInicial) * raioCamada;
      grupoOrbital.add(eletron);

      eletronOrbitais.push({
        mesh: eletron,
        raio: raioCamada,
        velocidade: velocidadeCamada,
        angulo: anguloInicial
      });
    }
  });

  // Retorna o raio externo total do átomo (último anel + margem dos elétrons)
  return maiorRaioOrbital + 0.25;
}

// Cores-alvo para transição suave (Color.lerp) no loop de animação
const corAlvoNucleo = new THREE.Color("#00d2ff");
const corAlvoNeutron = new THREE.Color("#0b2480");
const corAlvoNeutronBase = new THREE.Color("#06133b");
const corAlvoOrbital = new THREE.Color("#00d2ff");

function atualizarElemento3D(el) {
  const hexColor = el.themeColor || "#00d2ff";
  const novaCor = new THREE.Color(hexColor);

  // Define as novas cores-alvo para o núcleo e para os anéis orbitais
  corAlvoNucleo.copy(novaCor);
  corAlvoOrbital.copy(novaCor);

  // Mantém contraste entre prótons (brilho emissivo intenso) e nêutrons (ligeiramente mais opacos)
  corAlvoNeutron.copy(novaCor).multiplyScalar(0.28);
  corAlvoNeutronBase.copy(novaCor).multiplyScalar(0.18);

  // Calcula matematicamente o número de prótons e nêutrons: round(massaAtomica) - numeroAtomico
  const qtdProtons = el.numeroAtomico;
  const qtdNeutrons = Math.max(0, Math.round(el.massaAtomica) - el.numeroAtomico);
  const raioExternoNucleo = reconstruirNucleo(qtdProtons, qtdNeutrons);

  // Reconstrói os anéis orbitais e elétrons de acordo com o array distribuicaoEletronica
  const raioTotalAtomo = reconstruirOrbitais(el.distribuicaoEletronica, raioExternoNucleo);

  // Ajusta automaticamente o zoom da câmera para enquadrar o átomo perfeitamente no centro
  ajustarZoomCamera(raioTotalAtomo);

  // Sincroniza variável CSS --active-element-color para refletir o tema na interface
  document.documentElement.style.setProperty("--active-element-color", hexColor);
}

function atualizarPainelElemento(el) {
  simboloTopo.textContent = el.simbolo;
  tituloElemento.textContent = el.nome.toUpperCase();

  // Atualiza o elemento selecionado no Three.js (themeColor + núcleo InstancedMesh + orbitais)
  atualizarElemento3D(el);

  const qtdProtons = el.numeroAtomico;
  const qtdNeutrons = Math.max(0, Math.round(el.massaAtomica) - el.numeroAtomico);
  const distribuicaoTexto = (el.distribuicaoEletronica || [1]).join(" · ");

  containerFundamentos.innerHTML = `
    <div class="item-dado">
      <span class="rotulo" data-conceito="numeroAtomico" role="button" tabindex="0">Nº ATÔMICO</span>
      <span class="valor">${qtdProtons} p⁺</span>
    </div>
    <div class="item-dado">
      <span class="rotulo" data-conceito="neutrons" role="button" tabindex="0">NÊUTRONS</span>
      <span class="valor">${qtdNeutrons} n⁰</span>
    </div>
    <div class="item-dado">
      <span class="rotulo" data-conceito="massaAtomica" role="button" tabindex="0">MASSA ATÔMICA</span>
      <span class="valor">${el.massaAtomica} u</span>
    </div>
    <div class="item-dado">
      <span class="rotulo" data-conceito="valencia" role="button" tabindex="0">VALÊNCIA</span>
      <span class="valor">${el.eletronsValencia} e⁻</span>
    </div>
    <div class="item-dado">
      <span class="rotulo" data-conceito="camadas" role="button" tabindex="0">CAMADAS (${el.distribuicaoEletronica.length})</span>
      <span class="valor">${distribuicaoTexto}</span>
    </div>
    <div class="item-dado">
      <span class="rotulo" data-conceito="classificacao" role="button" tabindex="0">CLASSIFICAÇÃO</span>
      <span class="valor">${obterSerieQuimica(el)}</span>
    </div>
  `;

  containerFundamentos.querySelectorAll(".rotulo").forEach((rotuloEl) => {
    rotuloEl.addEventListener("click", () => {
      abrirModalConceito(rotuloEl.dataset.conceito);
    });
  });

  const listaUsos = obterUsosElemento(el);
  containerUsos.innerHTML = listaUsos.map((uso) => `<li>${uso}</li>`).join("");

  desenharEspectro(el);
}

function renderizarElementos() {
  container.innerHTML = elementos
    .map(
      (el, index) => `
      <button
        type="button"
        class="btn-elemento ${index === 0 ? "ativo" : ""}"
        data-index="${index}"
        style="grid-column: ${el.coluna}; grid-row: ${el.linha};"
        title="${el.numeroAtomico} - ${el.nome} | Camadas: [${el.distribuicaoEletronica.join(", ")}]"
      >
        <span class="num">${el.numeroAtomico}</span>
        <span class="simb">${el.simbolo}</span>
      </button>
    `
    )
    .join("");

  const botoes = container.querySelectorAll(".btn-elemento");
  botoes.forEach((btn) => {
    btn.addEventListener("click", () => {
      botoes.forEach((b) => b.classList.remove("ativo"));
      btn.classList.add("ativo");

      const el = elementos[btn.dataset.index];
      atualizarPainelElemento(el);
    });
  });

  atualizarPainelElemento(elementos[0]);
}

renderizarElementos();

// Variáveis de controle da animação
let anguloCamera = 0;
const relogio = new THREE.Clock();

let tempoAcumulado = 0;

function animar() {
  requestAnimationFrame(animar);

  const delta = relogio.getDelta();
  tempoAcumulado += delta;

  // Transição suave (Color.lerp) alterando material.color e material.emissive do núcleo e dos anéis orbitais
  const fatorLerp = Math.min(1, delta * 5.0);
  materialProton.color.lerp(corAlvoNucleo, fatorLerp);
  materialProton.emissive.lerp(corAlvoNucleo, fatorLerp);
  materialNeutron.color.lerp(corAlvoNeutronBase, fatorLerp);
  materialNeutron.emissive.lerp(corAlvoNeutron, fatorLerp);

  materialAnel.color.lerp(corAlvoOrbital, fatorLerp);
  materialAnel.emissive.lerp(corAlvoOrbital, fatorLerp);

  luzNucleo.color.lerp(corAlvoNucleo, fatorLerp);
  luzDirecional.color.lerp(corAlvoOrbital, fatorLerp);

  // Pulsação do brilho neon no núcleo e nos orbitais (refletido pelo UnrealBloomPass)
  const pulso = Math.sin(tempoAcumulado * 3) * 0.5 + 0.5;
  luzNucleo.intensity = 2.4 + pulso * 1.8;
  materialProton.emissiveIntensity = 2.1 + pulso * 0.9;
  materialNeutron.emissiveIntensity = 0.22 + pulso * 0.15;
  materialAnel.emissiveIntensity = 0.65 + pulso * 0.35;
  bloomPass.strength = 2.0 + pulso * 0.5;

  grupoNucleo.rotation.y = tempoAcumulado * 0.25;
  grupoNucleo.rotation.x = Math.sin(tempoAcumulado * 0.4) * 0.15;

  // Vibração orgânica de cada partícula no THREE.InstancedMesh
  if (instancedProtons && dadosProtons.length > 1) {
    for (let i = 0; i < dadosProtons.length; i++) {
      const p = dadosProtons[i];
      const vibracao = 1 + Math.sin(tempoAcumulado * 4 + p.fase) * 0.035;
      dummyNucleo.position.copy(p.posBase).multiplyScalar(vibracao);
      dummyNucleo.scale.setScalar(p.escala);
      dummyNucleo.updateMatrix();
      instancedProtons.setMatrixAt(i, dummyNucleo.matrix);
    }
    instancedProtons.instanceMatrix.needsUpdate = true;
  }

  if (instancedNeutrons && dadosNeutrons.length > 0) {
    for (let i = 0; i < dadosNeutrons.length; i++) {
      const n = dadosNeutrons[i];
      const vibracao = 1 + Math.sin(tempoAcumulado * 4 + n.fase) * 0.035;
      dummyNucleo.position.copy(n.posBase).multiplyScalar(vibracao);
      dummyNucleo.scale.setScalar(n.escala);
      dummyNucleo.updateMatrix();
      instancedNeutrons.setMatrixAt(i, dummyNucleo.matrix);
    }
    instancedNeutrons.instanceMatrix.needsUpdate = true;
  }

  // Movimento contínuo dos elétrons deslizando pelos anéis
  eletronOrbitais.forEach((item) => {
    item.angulo += item.velocidade * delta;
    item.mesh.position.x = Math.cos(item.angulo) * item.raio;
    item.mesh.position.y = Math.sin(item.angulo) * item.raio;
  });

  // Giro lento da câmera ao redor do núcleo com interpolação suave de zoom e enquadramento central
  raioCamera += (raioCameraAlvo - raioCamera) * fatorLerp;
  centroFocoY += (centroFocoYAlvo - centroFocoY) * fatorLerp;
  anguloCamera += 0.004;
  camera.position.x = Math.cos(anguloCamera) * raioCamera;
  camera.position.z = Math.sin(anguloCamera) * raioCamera;
  camera.position.y = centroFocoY + Math.sin(anguloCamera * 0.5) * (raioCamera * 0.14);
  camera.lookAt(0, centroFocoY, 0);

  composer.render();
}

animar();

// Responsividade ao redimensionar a janela (recalcula também o zoom de enquadramento)
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
  ajustarZoomCamera(raioAtomoAtual);
});

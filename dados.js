const elementos = [
  // Período 1
  {
    numeroAtomico: 1, simbolo: "H", nome: "Hidrogênio", massaAtomica: 1.008, eletronsValencia: 1, linha: 1, coluna: 1, themeColor: "#00d2ff", distribuicaoEletronica: [1],
    usosNotaveis: [
      "Base física da Ressonância Magnética (RM) médica através do alinhamento de spins dos prótons (¹H) nos tecidos.",
      "Protonterapia (feixes de prótons acelerados) para radioterapia oncológica de alta precisão (pico de Bragg).",
      "Referência em fantomas de água equivalentes ao tecido humano para calibração dosimétrica."
    ]
  },
  {
    numeroAtomico: 2, simbolo: "He", nome: "Hélio", massaAtomica: 4.0026, eletronsValencia: 2, linha: 1, coluna: 18, themeColor: "#ffaa44", distribuicaoEletronica: [2],
    usosNotaveis: [
      "Resfriamento criogênico de ímãs supercondutores em equipamentos de Ressonância Magnética (RM).",
      "Gás de preenchimento em câmaras de ionização e detectores proporcionais de radiação (³He para nêutrons).",
      "Feixes de íons de hélio (partículas alfa) em pesquisa de radioterapia por partículas pesadas."
    ]
  },

  // Período 2
  {
    numeroAtomico: 3, simbolo: "Li", nome: "Lítio", massaAtomica: 6.94, eletronsValencia: 1, linha: 2, coluna: 1, themeColor: "#ff0055", distribuicaoEletronica: [2, 1],
    usosNotaveis: [
      "Composição de dosímetros termoluminescentes (Fluoreto de Lítio - TLD-100) para monitoração individual em proteção radiológica.",
      "Detectores semicondutores Si(Li) e Ge(Li) para espectroscopia de raios X e radiação gama.",
      "Alvos geradores de nêutrons para Terapia por Captura de Nêutrons pelo Boro (BNCT)."
    ]
  },
  {
    numeroAtomico: 4, simbolo: "Be", nome: "Berílio", massaAtomica: 9.0122, eletronsValencia: 2, linha: 2, coluna: 2, themeColor: "#e2e8f0", distribuicaoEletronica: [2, 2],
    usosNotaveis: [
      "Janelas de saída de tubos de raios X (especialmente em mamografia) pela baixíssima atenuação de fótons de baixa energia.",
      "Janelas de detectores de radiação e tubos de raios X industriais por difração.",
      "Refletor e moderador de nêutrons em fontes radiológicas especiais."
    ]
  },
  {
    numeroAtomico: 5, simbolo: "B", nome: "Boro", massaAtomica: 10.81, eletronsValencia: 3, linha: 2, coluna: 13, themeColor: "#33ff66", distribuicaoEletronica: [2, 3],
    usosNotaveis: [
      "Agente principal na Terapia por Captura de Nêutrons pelo Boro (BNCT) para tumores cerebrais e de cabeça e pescoço.",
      "Blindagem radiológica contra nêutrons (polietileno borado e portas de salas de aceleradores lineares de alta energia).",
      "Tubos contadores proporcionais de BF₃ para detecção e dosimetria de nêutrons."
    ]
  },
  {
    numeroAtomico: 6, simbolo: "Carbono", simbolo: "C", nome: "Carbono", massaAtomica: 12.011, eletronsValencia: 4, linha: 2, coluna: 14, themeColor: "#ff8833", distribuicaoEletronica: [2, 4],
    usosNotaveis: [
      "Fibras de carbono radiotransparentes em tampos de mesas de raios X, tomografia, hemodinâmica e radioterapia.",
      "Radioisótopo Carbono-11 (¹¹C) em radiofármacos para Tomografia por Emissão de Pósitrons (PET).",
      "Hadronterapia com feixes de íons de carbono para tumores radiorresistentes."
    ]
  },
  {
    numeroAtomico: 7, simbolo: "N", nome: "Nitrogênio", massaAtomica: 14.007, eletronsValencia: 5, linha: 2, coluna: 15, themeColor: "#a855f7", distribuicaoEletronica: [2, 5],
    usosNotaveis: [
      "Radioisótopo Nitrogênio-13 (¹³N-amônia) para avaliação de perfusão miocárdica em exames de PET.",
      "Nitrogênio líquido para resfriamento de detectores de Germânio Hiperpuro (HPGe) em proteção radiológica.",
      "Criocirurgia médica e conservação criogênica de amostras biológicas e escudos térmicos de RM."
    ]
  },
  {
    numeroAtomico: 8, simbolo: "O", nome: "Oxigênio", massaAtomica: 15.999, eletronsValencia: 6, linha: 2, coluna: 16, themeColor: "#38bdf8", distribuicaoEletronica: [2, 6],
    usosNotaveis: [
      "Efeito Oxigênio em radiobiologia: atua como radiossensibilizador essencial para fixação de danos ao DNA tumoral na radioterapia.",
      "Radioisótopo Oxigênio-15 (¹⁵O) utilizado em PET para estudos quantitativos de fluxo sanguíneo e metabolismo cerebral.",
      "Água enriquecida com Oxigênio-18 (¹⁸O) como alvo de cíclotron para produzir Flúor-18 (¹⁸F)."
    ]
  },
  {
    numeroAtomico: 9, simbolo: "F", nome: "Flúor", massaAtomica: 18.998, eletronsValencia: 7, linha: 2, coluna: 17, themeColor: "#fde047", distribuicaoEletronica: [2, 7],
    usosNotaveis: [
      "Flúor-18 no radiofármaco ¹⁸F-FDG, padrão-ouro em exames oncológicos de PET-CT.",
      "Composição de cristais dosimétricos de Fluoreto de Lítio (LiF) e Fluoreto de Cálcio (CaF₂) em proteção radiológica.",
      "Fluoreto de Sódio (¹⁸F-NaF) para cintilografia óssea de alta resolução em PET."
    ]
  },
  {
    numeroAtomico: 10, simbolo: "Ne", nome: "Neônio", massaAtomica: 20.180, eletronsValencia: 8, linha: 2, coluna: 18, themeColor: "#ff3300", distribuicaoEletronica: [2, 8],
    usosNotaveis: [
      "Gás de preenchimento e extinção (quenching) em detectores Geiger-Müller e câmaras de ionização.",
      "Lasers de Hélio-Neônio (He-Ne) historicamente utilizados no sistema de alinhamento e posicionamento de pacientes em TC e radioterapia.",
      "Pesquisa em radioterapia experimental com feixes de íons pesados."
    ]
  },

  // Período 3
  {
    numeroAtomico: 11, simbolo: "Na", nome: "Sódio", massaAtomica: 22.990, eletronsValencia: 1, linha: 3, coluna: 1, themeColor: "#ffcc00", distribuicaoEletronica: [2, 8, 1],
    usosNotaveis: [
      "Cristais cintiladores de Iodeto de Sódio ativado com Tálio — NaI(Tl) — em gama-câmaras (SPECT) e monitores de radiação.",
      "Ressonância Magnética multinuclear de Sódio (²³Na-RM) para avaliação de viabilidade celular e tecidual.",
      "Solução veículo (Iodeto de Sódio ¹³¹I-NaI e Pertecnetato de Sódio ⁹⁹ᵐTc) na medicina nuclear."
    ]
  },
  {
    numeroAtomico: 12, simbolo: "Mg", nome: "Magnésio", massaAtomica: 24.305, eletronsValencia: 2, linha: 3, coluna: 2, themeColor: "#ffffff", distribuicaoEletronica: [2, 8, 2],
    usosNotaveis: [
      "Ligas leves em chassis de cassetes radiográficos e painéis de detectores digitais portáteis (DR).",
      "Dosímetros termoluminescentes de alta sensibilidade (Mg₂SiO₄ e LiF:Mg,Ti) para monitoração radiológica.",
      "Implantes ortopédicos bioabsorvíveis com baixo artefato metálico em Tomografia e Ressonância Magnética."
    ]
  },
  {
    numeroAtomico: 13, simbolo: "Al", nome: "Alumínio", massaAtomica: 26.982, eletronsValencia: 3, linha: 3, coluna: 13, themeColor: "#cbd5e1", distribuicaoEletronica: [2, 8, 3],
    usosNotaveis: [
      "Filtração inerente e adicional em tubos de raios X para barrar fótons de baixa energia e reduzir a dose na pele do paciente.",
      "Dosímetros de luminescência opticamente estimulada (OSL de Al₂O₃:C) para proteção radiológica ocupacional.",
      "Material espaçador interlamelar em grades antidifusoras e escudos para radiação beta (evitando Bremsstrahlung)."
    ]
  },
  {
    numeroAtomico: 14, simbolo: "Si", nome: "Silício", massaAtomica: 28.085, eletronsValencia: 4, linha: 3, coluna: 14, themeColor: "#60a5fa", distribuicaoEletronica: [2, 8, 4],
    usosNotaveis: [
      "Matrizes de Silício Amorfo (a-Si) e fotodiodos em detectores de painel plano (Flat Panel) da radiologia digital e portal imaging.",
      "Diodos semicondutores de silício para dosimetria in vivo em tempo real durante sessões de radioterapia.",
      "Fotodiodos de avalanche e fotomultiplicadores de silício (SiPM) em equipamentos modernos de PET-CT e TC."
    ]
  },
  {
    numeroAtomico: 15, simbolo: "P", nome: "Fósforo", massaAtomica: 30.974, eletronsValencia: 5, linha: 3, coluna: 15, themeColor: "#4ade80", distribuicaoEletronica: [2, 8, 5],
    usosNotaveis: [
      "Radioisótopo Fósforo-32 (³²P, emissor beta puro) em terapia radionuclídica de doenças mieloproliferativas e braquiterapia ocular.",
      "Espectroscopia por Ressonância Magnética de Fósforo (³¹P-ERM) para avaliar o metabolismo energético (ATP) muscular e cerebral.",
      "Placas de fósforo fotoestimulável em sistemas de Radiologia Computadorizada (CR)."
    ]
  },
  {
    numeroAtomico: 16, simbolo: "S", nome: "Enxofre", massaAtomica: 32.06, eletronsValencia: 6, linha: 3, coluna: 16, themeColor: "#3b82f6", distribuicaoEletronica: [2, 8, 6],
    usosNotaveis: [
      "Enxofre coloidal marcado com ⁹⁹ᵐTc para cintilografia de fígado, baço e pesquisa de linfonodo sentinela.",
      "Hexafluoreto de Enxofre (SF₆) como gás isolante dielétrico em aceleradores lineares de radioterapia e geradores de raios X industriais.",
      "Microbolhas de SF₆ utilizadas como meio de contraste seguro em ultrassonografia médica."
    ]
  },
  {
    numeroAtomico: 17, simbolo: "Cl", nome: "Cloro", massaAtomica: 35.45, eletronsValencia: 7, linha: 3, coluna: 17, themeColor: "#a3e635", distribuicaoEletronica: [2, 8, 7],
    usosNotaveis: [
      "Solução fisiológica de Cloreto de Sódio (NaCl 0,9%) para eluição de geradores de ⁹⁹Mo/⁹⁹ᵐTc em serviços de medicina nuclear.",
      "Composto de radiofármacos específicos como Cloreto de Tálio (²⁰¹TlCl) e Cloreto de Rádio (²²³RaCl₂).",
      "Desinfecção hospitalar de chassis radiográficos, mesas de exame e superfícies de clínicas de imagem."
    ]
  },
  {
    numeroAtomico: 18, simbolo: "Ar", nome: "Argônio", massaAtomica: 39.948, eletronsValencia: 8, linha: 3, coluna: 18, themeColor: "#9333ea", distribuicaoEletronica: [2, 8, 8],
    usosNotaveis: [
      "Gás de ionização principal em câmaras de ionização pressurizadas (curiômetros / calibradores de dose) na medicina nuclear.",
      "Coagulação por plasma de argônio em procedimentos endoscópicos e cirurgias oncológicas.",
      "Gás de preenchimento em contadores proporcionais para monitoração de contaminação radiológica."
    ]
  },

  // Período 4
  {
    numeroAtomico: 19, simbolo: "K", nome: "Potássio", massaAtomica: 39.098, eletronsValencia: 1, linha: 4, coluna: 1, themeColor: "#c084fc", distribuicaoEletronica: [2, 8, 8, 1],
    usosNotaveis: [
      "Iodeto de Potássio (KI) como agente bloqueador da tireoide em emergências radiológicas e nucleares contra o ¹³¹I.",
      "Potássio-40 (⁴⁰K) como referência natural de radioatividade interna do corpo humano em contadores de corpo inteiro.",
      "Análogo fisiológico avaliado por cintilografia de perfusão miocárdica."
    ]
  },
  {
    numeroAtomico: 20, simbolo: "Ca", nome: "Cálcio", massaAtomica: 40.078, eletronsValencia: 2, linha: 4, coluna: 2, themeColor: "#ff5500", distribuicaoEletronica: [2, 8, 8, 2],
    usosNotaveis: [
      "Alvo principal na Densitometria Óssea (DEXA) e no Escore de Cálcio Coronariano por Tomografia Computadorizada.",
      "Tungstato de Cálcio (CaWO₄) historicamente utilizado em écrans (telas intensificadoras) radiográficos.",
      "Dosímetros termoluminescentes de Sulfato de Cálcio (CaSO₄:Dy) e Fluoreto de Cálcio (CaF₂) em proteção radiológica."
    ]
  },
  {
    numeroAtomico: 21, simbolo: "Sc", nome: "Escândio", massaAtomica: 44.956, eletronsValencia: 2, linha: 4, coluna: 3, themeColor: "#fb923c", distribuicaoEletronica: [2, 8, 9, 2],
    usosNotaveis: [
      "Par teranóstico Escândio-44 (⁴⁴Sc para PET) e Escândio-47 (⁴⁷Sc para terapia) em medicina nuclear oncológica.",
      "Fontes de Escândio-46 utilizadas como traçadores radiológicos na indústria.",
      "Filtros especiais de feixe de nêutrons em instalações de pesquisa radiológica."
    ]
  },
  {
    numeroAtomico: 22, simbolo: "Ti", nome: "Titânio", massaAtomica: 47.867, eletronsValencia: 2, linha: 4, coluna: 4, themeColor: "#e0f2fe", distribuicaoEletronica: [2, 8, 10, 2],
    usosNotaveis: [
      "Encapsulamento biocompatível de sementes radioativas de Iodo-125 e Paládio-103 para braquiterapia prostática e ocular.",
      "Próteses e clipes cirúrgicos não ferromagnéticos compatíveis com exames de Ressonância Magnética.",
      "Janelas de saída do feixe de elétrons no cabeçote de aceleradores lineares clínicos."
    ]
  },
  {
    numeroAtomico: 23, simbolo: "V", nome: "Vanádio", massaAtomica: 50.942, eletronsValencia: 2, linha: 4, coluna: 5, themeColor: "#84cc16", distribuicaoEletronica: [2, 8, 11, 2],
    usosNotaveis: [
      "Ligas biocompatíveis de Titânio-Alumínio-Vanádio (Ti-6Al-4V) em implantes ortopédicos avaliados por radiografia e TC.",
      "Detectores de nêutrons autoalimentados (SPND) de vanádio para monitoração de fluxo em reatores produtores de radioisótopos.",
      "Filtros de corte K em espectroscopia de raios X."
    ]
  },
  {
    numeroAtomico: 24, simbolo: "Cr", nome: "Cromo", massaAtomica: 51.996, eletronsValencia: 1, linha: 4, coluna: 6, themeColor: "#22c55e", distribuicaoEletronica: [2, 8, 13, 1],
    usosNotaveis: [
      "Radioisótopo Cromo-51 (⁵¹Cr) na medicina nuclear para marcação de hemácias, determinação de volemia e taxa de filtração glomerular.",
      "Componente essencial do aço inoxidável em carcaças de equipamentos de radioterapia, teleterapia e bancadas de radiofarmácia.",
      "Anodos de tubos de raios X por difração para análise cristalográfica."
    ]
  },
  {
    numeroAtomico: 25, simbolo: "Mn", nome: "Manganês", massaAtomica: 54.938, eletronsValencia: 2, linha: 4, coluna: 7, themeColor: "#bef264", distribuicaoEletronica: [2, 8, 13, 2],
    usosNotaveis: [
      "Agentes de contraste paramagnéticos à base de Manganês (Mn-DPDP) para Ressonância Magnética hepatobiliar.",
      "Dopante ativador em dosímetros termoluminescentes (CaF₂:Mn e CaSO₄:Mn) para controle de doses de radiação.",
      "Radioisótopo Manganês-52 (⁵²Mn) em pesquisa de imagem molecular híbrida PET/RM."
    ]
  },
  {
    numeroAtomico: 26, simbolo: "Fe", nome: "Ferro", massaAtomica: 55.845, eletronsValencia: 2, linha: 4, coluna: 8, themeColor: "#f59e0b", distribuicaoEletronica: [2, 8, 14, 2],
    usosNotaveis: [
      "Sulfato Ferroso no dosímetro químico de Fricke — padrão absoluto para calibração de feixes de radioterapia.",
      "Nanopartículas superparamagnéticas de óxido de ferro (SPIO) como contraste em Ressonância Magnética e hipertermia magnética.",
      "Blindagem estrutural de aço pesado em portas e bunkers de aceleradores lineares e gamagrafia industrial."
    ]
  },
  {
    numeroAtomico: 27, simbolo: "Co", nome: "Cobalto", massaAtomica: 58.933, eletronsValencia: 2, linha: 4, coluna: 9, themeColor: "#2563eb", distribuicaoEletronica: [2, 8, 15, 2],
    usosNotaveis: [
      "Fonte de Cobalto-60 (⁶⁰Co) em unidades de teleterapia oncológica e radiocirurgia estereotáxica cerebral (Gamma Knife).",
      "Irradiadores industriais de ⁶⁰Co para radioesterilização de materiais médico-hospitalares (seringas, luvas e implantes).",
      "Fontes seladas de ⁶⁰Co para gamagrafia industrial de peças metálicas espessas e calibração de detectores."
    ]
  },
  {
    numeroAtomico: 28, simbolo: "Ni", nome: "Níquel", massaAtomica: 58.693, eletronsValencia: 2, linha: 4, coluna: 10, themeColor: "#10b981", distribuicaoEletronica: [2, 8, 16, 2],
    usosNotaveis: [
      "Ligas com memória de forma (Nitinol - Níquel-Titânio) em stents vasculares implantados sob fluoroscopia intervencionista.",
      "Fonte beta de Níquel-63 (⁶³Ni) em detectores de captura de elétrons para análises toxicológicas e ambientais.",
      "Filtros seletivos de feixe em tubos de raios X com anodo de cobre."
    ]
  },
  {
    numeroAtomico: 29, simbolo: "Cu", nome: "Cobre", massaAtomica: 63.546, eletronsValencia: 1, linha: 4, coluna: 11, themeColor: "#00ffcc", distribuicaoEletronica: [2, 8, 18, 1],
    usosNotaveis: [
      "Corpo do ânodo e sistema de dissipação térmica em tubos de raios X, além de filtros adicionais de feixe em angiografia e pediatria.",
      "Gaiola de Faraday em cobre para blindagem de radiofrequência (RF) nas salas de Ressonância Magnética.",
      "Radioisótopos Cobre-64 (⁶⁴Cu para PET) e Cobre-67 (⁶⁷Cu para radioimunoterapia) em medicina nuclear."
    ]
  },
  {
    numeroAtomico: 30, simbolo: "Zn", nome: "Zinco", massaAtomica: 65.38, eletronsValencia: 2, linha: 4, coluna: 12, themeColor: "#2dd4bf", distribuicaoEletronica: [2, 8, 18, 2],
    usosNotaveis: [
      "Cintiladores de Sulfeto de Zinco — ZnS(Ag) — em monitores de contaminação para detecção de partículas alfa na proteção radiológica.",
      "Telureto de Cádmio e Zinco (CZT) em detectores semicondutores de estado sólido para gama-câmaras cardíacas de alta eficiência.",
      "Blindagem de brometo de zinco em janelas líquidas transparentes de células quentes."
    ]
  },
  {
    numeroAtomico: 31, simbolo: "Ga", nome: "Gálio", massaAtomica: 69.723, eletronsValencia: 3, linha: 4, coluna: 13, themeColor: "#818cf8", distribuicaoEletronica: [2, 8, 18, 3],
    usosNotaveis: [
      "Gálio-68 (⁶⁸Ga-PSMA e ⁶⁸Ga-DOTATATE) em exames de PET-CT para câncer de próstata e tumores neuroendócrinos.",
      "Citrato de Gálio-67 (⁶⁷Ga) em cintilografia para pesquisa de processos inflamatórios, infecciosos e linfomas.",
      "Ligas líquidas de Gálio-Índio-Estanho (Galinstan) para lubrificação e resfriamento de tubos de raios X de tomografia de alta potência."
    ]
  },
  {
    numeroAtomico: 32, simbolo: "Ge", nome: "Germânio", massaAtomica: 72.630, eletronsValencia: 4, linha: 4, coluna: 14, themeColor: "#94a3b8", distribuicaoEletronica: [2, 8, 18, 4],
    usosNotaveis: [
      "Geradores de Germânio-68 / Gálio-68 (⁶⁸Ge/⁶⁸Ga) para produção hospitalar de radiofármacos de PET sem necessidade de cíclotron.",
      "Detectores de Germânio Hiperpuro (HPGe) para espectrometria gama de altíssima resolução em radioproteção.",
      "Cristais cintiladores de Germanato de Bismuto (BGO) em anéis de detectores de PET."
    ]
  },
  {
    numeroAtomico: 33, simbolo: "As", nome: "Arsênio", massaAtomica: 74.922, eletronsValencia: 5, linha: 4, coluna: 15, themeColor: "#60a5fa", distribuicaoEletronica: [2, 8, 18, 5],
    usosNotaveis: [
      "Arsenieto de Gálio (GaAs) em detectores semicondutores de raios X com contagem direta de fótons.",
      "Isótopos de Arsênio (⁷²As e ⁷⁴As) em pesquisa de imuno-PET de meia-vida longa.",
      "Trióxido de arsênio na terapia oncológica da leucemia promielocítica aguda."
    ]
  },
  {
    numeroAtomico: 34, simbolo: "Se", nome: "Selênio", massaAtomica: 78.971, eletronsValencia: 6, linha: 4, coluna: 16, themeColor: "#38bdf8", distribuicaoEletronica: [2, 8, 18, 6],
    usosNotaveis: [
      "Camada fotocondutora de Selênio Amorfo (a-Se) em detectores de conversão direta de mamografia digital e radiografia digital (DR).",
      "Fonte de Selênio-75 (⁷⁵Se) amplamente utilizada em gamagrafia industrial de tubulações e soldas com menor zona de exclusão.",
      "Radiofármaco ⁷⁵Se-SeHCAT em medicina nuclear para investigação de má absorção de ácidos biliares."
    ]
  },
  {
    numeroAtomico: 35, simbolo: "Br", nome: "Bromo", massaAtomica: 79.904, eletronsValencia: 7, linha: 4, coluna: 17, themeColor: "#f97316", distribuicaoEletronica: [2, 8, 18, 7],
    usosNotaveis: [
      "Brometo de Prata (AgBr) na emulsão de filmes radiográficos convencionais e filmes dosimétricos de radioproteção.",
      "Cristais cintiladores de Brometo de Lantânio — LaBr₃(Ce) — de resposta ultrarrápida para detectores de radiação e TOF-PET.",
      "Gás de extinção (quenching) em tubos detectores Geiger-Müller."
    ]
  },
  {
    numeroAtomico: 36, simbolo: "Kr", nome: "Criptônio", massaAtomica: 83.798, eletronsValencia: 8, linha: 4, coluna: 18, themeColor: "#6ee7b7", distribuicaoEletronica: [2, 8, 18, 8],
    usosNotaveis: [
      "Gás radioativo Criptônio-81m (⁸¹ᵐKr) para cintilografia de ventilação pulmonar em medicina nuclear.",
      "Ressonância Magnética funcional pulmonar com gás Criptônio-83 hiperpolarizado.",
      "Gás de preenchimento em câmaras de ionização para detectores de Tomografia Computadorizada de gerações anteriores."
    ]
  },

  // Período 5
  {
    numeroAtomico: 37, simbolo: "Rb", nome: "Rubídio", massaAtomica: 85.468, eletronsValencia: 1, linha: 5, coluna: 1, themeColor: "#d946ef", distribuicaoEletronica: [2, 8, 18, 8, 1],
    usosNotaveis: [
      "Cloreto de Rubídio-82 (⁸²Rb) obtido via gerador ⁸²Sr/⁸²Rb para PET cardíaco de perfusão miocárdica.",
      "Bombeamento óptico por vapor de rubídio para produzir gases nobres hiperpolarizados usados em RM pulmonar.",
      "Traçador biológico do transporte de potássio celular em estudos radiológicos."
    ]
  },
  {
    numeroAtomico: 38, simbolo: "Sr", nome: "Estrôncio", massaAtomica: 87.62, eletronsValencia: 2, linha: 5, coluna: 2, themeColor: "#ff1a1a", distribuicaoEletronica: [2, 8, 18, 8, 2],
    usosNotaveis: [
      "Cloreto de Estrôncio-89 (⁸⁹Sr) para terapia radionuclídica paliativa da dor em metástases ósseas.",
      "Aplicadores planos e oftálmicos de Estrôncio-90 (⁹⁰Sr/⁹⁰Y) para betaterapia de pterígio e queloides.",
      "Isótopo pai em geradores de ⁸²Sr/⁸²Rb para cardiologia nuclear em PET."
    ]
  },
  {
    numeroAtomico: 39, simbolo: "Y", nome: "Ítrio", massaAtomica: 88.906, eletronsValencia: 2, linha: 5, coluna: 3, themeColor: "#ef4444", distribuicaoEletronica: [2, 8, 18, 9, 2],
    usosNotaveis: [
      "Microesferas de Ítrio-90 (⁹⁰Y, emissor beta puro) para radioembolização seletiva (SIRT) de tumores hepáticos.",
      "Cristais cintiladores de Silicato de Lutécio e Ítrio (LYSO) nos detectores dos equipamentos modernos de PET-CT.",
      "Lasers médicos de Nd:YAG (Granada de Ítrio e Alumínio) em oftalmologia e cirurgia."
    ]
  },
  {
    numeroAtomico: 40, simbolo: "Zr", nome: "Zircônio", massaAtomica: 91.224, eletronsValencia: 2, linha: 5, coluna: 4, themeColor: "#fca5a5", distribuicaoEletronica: [2, 8, 18, 10, 2],
    usosNotaveis: [
      "Zircônio-89 (⁸⁹Zr) para marcação de anticorpos monoclonais em exames de Imuno-PET de longa duração.",
      "Revestimento de elementos combustíveis em reatores nucleares produtores de radioisótopos médicos.",
      "Cerâmicas de zircônia biocompatíveis em próteses dentárias e ortopédicas sem artefatos magnéticos em RM."
    ]
  },
  {
    numeroAtomico: 41, simbolo: "Nb", nome: "Nióbio", massaAtomica: 92.906, eletronsValencia: 1, linha: 5, coluna: 5, themeColor: "#38bdf8", distribuicaoEletronica: [2, 8, 18, 12, 1],
    usosNotaveis: [
      "Fios supercondutores de Nióbio-Titânio (NbTi) essenciais para construir as bobinas dos ímãs de Ressonância Magnética (1,5T e 3T).",
      "Cavidades de radiofrequência supercondutoras em aceleradores de partículas para radioterapia e produção de radioisótopos.",
      "Ligas ortopédicas hipoalergênicas e não magnéticas compatíveis com ambiente de RM."
    ]
  },
  {
    numeroAtomico: 42, simbolo: "Mo", nome: "Molibdênio", massaAtomica: 95.95, eletronsValencia: 1, linha: 5, coluna: 6, themeColor: "#a3e635", distribuicaoEletronica: [2, 8, 18, 13, 1],
    usosNotaveis: [
      "Alvo do ânodo e filtro de feixe (Mo/Mo) em tubos de raios X de mamografia devido aos raios X característicos de ~17,5 keV e 19,6 keV.",
      "Molibdênio-99 (⁹⁹Mo) como radionuclídeo pai nos geradores de ⁹⁹Mo/⁹⁹ᵐTc, base de mais de 80% dos exames de medicina nuclear.",
      "Componente da haste e do prato rotatório de ânodos em tubos de raios X convencionais e de tomografia (liga TZM)."
    ]
  },
  {
    numeroAtomico: 43, simbolo: "Tc", nome: "Tecnécio", massaAtomica: 98, eletronsValencia: 2, linha: 5, coluna: 7, themeColor: "#67e8f9", distribuicaoEletronica: [2, 8, 18, 13, 2],
    usosNotaveis: [
      "Tecnécio-99m (⁹⁹ᵐTc): radioisótopo mais utilizado na medicina nuclear mundial para cintilografia óssea, cardíaca, renal e cerebral (SPECT).",
      "Emissão gama pura ideal de 140 keV e meia-vida de 6 horas, minimizando a dose de radiação no paciente.",
      "Gás Technegas (nanopartículas de carbono marcadas com ⁹⁹ᵐTc) para cintilografia de ventilação pulmonar."
    ]
  },
  {
    numeroAtomico: 44, simbolo: "Ru", nome: "Rutênio", massaAtomica: 101.07, eletronsValencia: 1, linha: 5, coluna: 8, themeColor: "#fb7185", distribuicaoEletronica: [2, 8, 18, 15, 1],
    usosNotaveis: [
      "Placas oftálmicas côncavas de Rutênio-106 (¹⁰⁶Ru) para braquiterapia episcleral de melanomas uveais e retinoblastomas.",
      "Compostos quimioterápicos e radiossensibilizadores à base de rutênio em oncologia.",
      "Marcador radioativo em estudos farmacocinéticos."
    ]
  },
  {
    numeroAtomico: 45, simbolo: "Rh", nome: "Ródio", massaAtomica: 102.91, eletronsValencia: 1, linha: 5, coluna: 9, themeColor: "#f43f5e", distribuicaoEletronica: [2, 8, 18, 16, 1],
    usosNotaveis: [
      "Pista focal do ânodo e filtro adicional (combinações Mo/Rh e Rh/Rh) em mamógrafos para mamas densas e espessas (~20,2 keV).",
      "Detectores de nêutrons autoalimentados (SPND) de ródio para monitoração de fluxo em reatores produtores de radioisótopos.",
      "Filtros de feixe em tubos de raios X para redução seletiva de dose."
    ]
  },
  {
    numeroAtomico: 46, simbolo: "Pd", nome: "Paládio", massaAtomica: 106.42, eletronsValencia: 10, linha: 5, coluna: 10, themeColor: "#cbd5e1", distribuicaoEletronica: [2, 8, 18, 18],
    usosNotaveis: [
      "Sementes permanentes de Paládio-103 (¹⁰³Pd) para braquiterapia de baixa taxa de dose (LDR) no câncer de próstata e melanoma ocular.",
      "Purificação por difusão de hidrogênio/deutério em aceleradores de partículas médicos.",
      "Marcadores fiduciais radiopacos implantáveis para radioterapia guiada por imagem (IGRT)."
    ]
  },
  {
    numeroAtomico: 47, simbolo: "Ag", nome: "Prata", massaAtomica: 107.87, eletronsValencia: 1, linha: 5, coluna: 11, themeColor: "#e2e8f0", distribuicaoEletronica: [2, 8, 18, 18, 1],
    usosNotaveis: [
      "Haletos de prata (AgBr) como cristais sensíveis à radiação em filmes radiográficos e dosimétricos.",
      "Filtros adicionais de Prata (Ag) em equipamentos modernos de mamografia digital e tomossíntese mamária.",
      "Vidros de fosfato ativados com prata para dosimetria de radioluminescência (RPLD) em proteção radiológica."
    ]
  },
  {
    numeroAtomico: 48, simbolo: "Cd", nome: "Cádmio", massaAtomica: 112.41, eletronsValencia: 2, linha: 5, coluna: 12, themeColor: "#ef4444", distribuicaoEletronica: [2, 8, 18, 18, 2],
    usosNotaveis: [
      "Detectores semicondutores de Telureto de Cádmio (CdTe) e CZT para mamografia espectral, densitometria e gama-câmaras.",
      "Cristais cintiladores de Tungstato de Cádmio (CdWO₄) em detectores de Tomografia Computadorizada e inspeção radiológica industrial.",
      "Blindagem e filtros absorvedores de nêutrons térmicos em proteção radiológica."
    ]
  },
  {
    numeroAtomico: 49, simbolo: "In", nome: "Índio", massaAtomica: 114.82, eletronsValencia: 3, linha: 5, coluna: 13, themeColor: "#4f46e5", distribuicaoEletronica: [2, 8, 18, 18, 3],
    usosNotaveis: [
      "Índio-111 (¹¹¹In-Octreoscan e marcação de leucócitos) em cintilografia para tumores neuroendócrinos e infecções ocultas.",
      "Folhas de ativação de Índio para dosimetria de nêutrons em acidentes radiológicos e salas de aceleradores de alta energia.",
      "Ligas de baixo ponto de fusão para confecção de blocos de colimação personalizados em radioterapia."
    ]
  },
  {
    numeroAtomico: 50, simbolo: "Sn", nome: "Estanho", massaAtomica: 118.71, eletronsValencia: 4, linha: 5, coluna: 14, themeColor: "#93c5fd", distribuicaoEletronica: [2, 8, 18, 18, 4],
    usosNotaveis: [
      "Cloreto Estanoso (SnCl₂) como agente redutor indispensável nos kits liofilizados para marcação de radiofármacos com ⁹⁹ᵐTc.",
      "Filtro de Estanho (Sn filtration) em Tomografia Computadorizada de dupla energia e protocolos de ultrabaixa dose.",
      "Aventais de proteção radiológica 'Lead-Free' (livres de chumbo), combinando estanho, bismuto e tungstênio para menor peso."
    ]
  },
  {
    numeroAtomico: 51, simbolo: "Sb", nome: "Antimônio", massaAtomica: 121.76, eletronsValencia: 5, linha: 5, coluna: 15, themeColor: "#86efac", distribuicaoEletronica: [2, 8, 18, 18, 5],
    usosNotaveis: [
      "Fotocátodos bialcalinos de Antimônio (Sb-K-Cs) em tubos fotomultiplicadores (PMTs) de gama-câmaras e equipamentos PET.",
      "Agente endurecedor em ligas de chumbo antimoniado para tijolos de blindagem radiológica, castelos e colimadores.",
      "Fontes de nêutrons de Antimônio-Berílio (¹²⁴Sb-Be) para ativação neutrônica e calibração."
    ]
  },
  {
    numeroAtomico: 52, simbolo: "Te", nome: "Telúrio", massaAtomica: 127.60, eletronsValencia: 6, linha: 5, coluna: 16, themeColor: "#4ade80", distribuicaoEletronica: [2, 8, 18, 18, 6],
    usosNotaveis: [
      "Alvo de Telúrio (¹³⁰Te / ¹²²Te) irradiado para produção de Iodo-131 (¹³¹I) e Iodo-123 (¹²³I) para medicina nuclear.",
      "Componente essencial dos semicondutores CdTe e CdZnTe (CZT) usados em detectores digitais diretos de raios X e gama.",
      "Pesquisa em dosimetria de vidros teluritos para proteção radiológica."
    ]
  },
  {
    numeroAtomico: 53, simbolo: "I", nome: "Iodo", massaAtomica: 126.90, eletronsValencia: 7, linha: 5, coluna: 17, themeColor: "#a855f7", distribuicaoEletronica: [2, 8, 18, 18, 7],
    usosNotaveis: [
      "Elemento base dos meios de contraste iodados intravasculares em Tomografia Computadorizada, urografia e angiografia (borda K em 33,2 keV).",
      "Radioisótopos Iodo-131 (terapia ablativa de câncer de tireoide), Iodo-123 (cintilografia) e Iodo-125 (sementes de braquiterapia).",
      "Cristais cintiladores de Iodeto de Césio (CsI) e Iodeto de Sódio (NaI) em detectores de radiologia digital e medicina nuclear."
    ]
  },
  {
    numeroAtomico: 54, simbolo: "Xe", nome: "Xenônio", massaAtomica: 131.29, eletronsValencia: 8, linha: 5, coluna: 18, themeColor: "#60a5fa", distribuicaoEletronica: [2, 8, 18, 18, 8],
    usosNotaveis: [
      "Gás radioativo Xenônio-133 (¹³³Xe) em estudos de ventilação pulmonar e fluxo sanguíneo cerebral na medicina nuclear.",
      "Ressonância Magnética pulmonar de alta resolução utilizando gás Xenônio-129 hiperpolarizado.",
      "Câmaras de ionização de gás Xenônio pressurizado em detectores de raios X e tomógrafos."
    ]
  },

  // Período 6 (com Lantanídeos na linha 9)
  {
    numeroAtomico: 55, simbolo: "Cs", nome: "Césio", massaAtomica: 132.91, eletronsValencia: 1, linha: 6, coluna: 1, themeColor: "#6366f1", distribuicaoEletronica: [2, 8, 18, 18, 8, 1],
    usosNotaveis: [
      "Cristais cintiladores colunares de Iodeto de Césio — CsI(Tl) — em detectores Flat Panel de radiografia digital e intensificadores de imagem.",
      "Fontes de Césio-137 (¹³⁷Cs, 662 keV) para calibração de monitores de proteção radiológica, irradiadores de sangue e braquiterapia.",
      "Césio-131 (¹³¹Cs) em sementes permanentes de braquiterapia para tumores de próstata e cérebro."
    ]
  },
  {
    numeroAtomico: 56, simbolo: "Ba", nome: "Bário", massaAtomica: 137.33, eletronsValencia: 2, linha: 6, coluna: 2, themeColor: "#66ff33", distribuicaoEletronica: [2, 8, 18, 18, 8, 2],
    usosNotaveis: [
      "Sulfato de Bário (BaSO₄) como meio de contraste radiopaco padrão para exames fluoroscópicos do trato gastrointestinal (seriografia e enema opaco).",
      "Argamassa baritada (barita) aplicada nas paredes de salas de raios X e tomografia para blindagem e proteção radiológica.",
      "Fósforo fotoestimulável de Fluorobrometo de Bário (BaFBr:Eu²⁺) nas placas de imagem de Radiologia Computadorizada (CR)."
    ]
  },
  {
    numeroAtomico: 57, simbolo: "La", nome: "Lantânio", massaAtomica: 138.91, eletronsValencia: 2, linha: 9, coluna: 3, themeColor: "#38bdf8", distribuicaoEletronica: [2, 8, 18, 18, 9, 2],
    usosNotaveis: [
      "Cristais cintiladores de Brometo de Lantânio — LaBr₃(Ce) — de altíssima resolução energética e temporal para TOF-PET e espectrometria gama.",
      "Telas intensificadoras (écrans) de Oxicloreto e Oxibrometo de Lantânio na radiologia.",
      "Catodos emissores de Hexaboreto de Lantânio (LaB₆) em fontes de feixes de elétrons e microscopia/radiologia de alta resolução."
    ]
  },
  {
    numeroAtomico: 58, simbolo: "Ce", nome: "Cério", massaAtomica: 140.12, eletronsValencia: 2, linha: 9, coluna: 4, themeColor: "#facc15", distribuicaoEletronica: [2, 8, 18, 19, 9, 2],
    usosNotaveis: [
      "Ativador luminescente essencial nos cristais cintiladores rápidos de PET-CT (LSO:Ce, LYSO:Ce e LaBr₃:Ce).",
      "Vidros de proteção radiológica dopados com Cério para evitar o escurecimento induzido por altas doses de radiação.",
      "Dosimetria química de altas doses (dosímetro de sulfato cérico-ceroso) em irradiação industrial."
    ]
  },
  {
    numeroAtomico: 59, simbolo: "Pr", nome: "Praseodímio", massaAtomica: 140.91, eletronsValencia: 2, linha: 9, coluna: 5, themeColor: "#a3e635", distribuicaoEletronica: [2, 8, 18, 21, 8, 2],
    usosNotaveis: [
      "Ativador em cintiladores cerâmicos ultrarrápidos (GOS:Pr - Oxissulfeto de Gadolínio dopado com Praseodímio) em detectores de Tomografia Computadorizada.",
      "Ligas de ímãs permanentes (NdPrFeB) para equipamentos de Ressonância Magnética de baixo campo.",
      "Vidros especiais de filtração óptica e proteção em procedimentos a laser."
    ]
  },
  {
    numeroAtomico: 60, simbolo: "Nd", nome: "Neodímio", massaAtomica: 144.24, eletronsValencia: 2, linha: 9, coluna: 6, themeColor: "#c084fc", distribuicaoEletronica: [2, 8, 18, 22, 8, 2],
    usosNotaveis: [
      "Superímãs permanentes de Neodímio-Ferro-Boro (Nd₂Fe₁₄B) utilizados em aparelhos de Ressonância Magnética aberta e extremidades.",
      "Lasers médicos de Nd:YAG para litotripsia, oftalmologia, dermatologia e ablação guiada por imagem.",
      "Vidros filtrantes em telas e visores de equipamentos de diagnóstico."
    ]
  },
  {
    numeroAtomico: 61, simbolo: "Pm", nome: "Promécio", massaAtomica: 145, eletronsValencia: 2, linha: 9, coluna: 7, themeColor: "#f472b6", distribuicaoEletronica: [2, 8, 18, 23, 8, 2],
    usosNotaveis: [
      "Fonte beta pura de Promécio-147 (¹⁴⁷Pm) em medidores radiométricos industriais de espessura de materiais finos.",
      "Baterias betavoltaicas nucleares estudadas historicamente para marca-passos cardíacos de longa duração.",
      "Fontes de referência para calibração de detectores de radiação beta em proteção radiológica."
    ]
  },
  {
    numeroAtomico: 62, simbolo: "Sm", nome: "Samário", massaAtomica: 150.36, eletronsValencia: 2, linha: 9, coluna: 8, themeColor: "#fb923c", distribuicaoEletronica: [2, 8, 18, 24, 8, 2],
    usosNotaveis: [
      "Radiofármaco Samário-153 EDTMP (¹⁵³Sm-Lexidronam) com tropismo ósseo para alívio da dor em metástases ósseas (emite beta terapêutico e gama de 103 keV para imagem).",
      "Ímãs permanentes de Samário-Cobalto (SmCo) resistentes ao calor em componentes de aceleradores e tubos especiais.",
      "Blindagens compostas para absorção de nêutrons térmicos."
    ]
  },
  {
    numeroAtomico: 63, simbolo: "Eu", nome: "Európio", massaAtomica: 151.96, eletronsValencia: 2, linha: 9, coluna: 9, themeColor: "#ff0044", distribuicaoEletronica: [2, 8, 18, 25, 8, 2],
    usosNotaveis: [
      "Dopante ativador (Eu²⁺) nas placas de fósforo fotoestimulável (BaFBr:Eu) dos sistemas de Radiologia Computadorizada (CR).",
      "Fontes seladas multigama de Európio-152 (¹⁵²Eu) para calibração de eficiência energética de espectrômetros HPGe em proteção radiológica.",
      "Cintiladores de Iodeto de Estrôncio dopado com Európio (SrI₂:Eu) para detecção gama de alta resolução."
    ]
  },
  {
    numeroAtomico: 64, simbolo: "Gd", nome: "Gadolínio", massaAtomica: 157.25, eletronsValencia: 2, linha: 9, coluna: 10, themeColor: "#f87171", distribuicaoEletronica: [2, 8, 18, 25, 9, 2],
    usosNotaveis: [
      "Agente de contraste paramagnético padrão-ouro em exames de Ressonância Magnética (quelatos de Gd³⁺ que encurtam o tempo de relaxação T1).",
      "Fósforo cintilador de Oxissulfeto de Gadolínio (Gd₂O₂S / GOS) em écrans radiográficos, detectores Flat Panel (DR) e detectores de TC.",
      "Altíssima seção de choque para captura de nêutrons térmicos em blindagem nuclear e pesquisa de terapia por captura de nêutrons (GdNCT)."
    ]
  },
  {
    numeroAtomico: 65, simbolo: "Tb", nome: "Térbio", massaAtomica: 158.93, eletronsValencia: 2, linha: 9, coluna: 11, themeColor: "#22c55e", distribuicaoEletronica: [2, 8, 18, 27, 8, 2],
    usosNotaveis: [
      "Ativador luminescente verde no fósforo Gd₂O₂S:Tb (GOS:Tb), amplamente usado em écrans de terras raras e detectores indiretos de radiografia digital.",
      " quadruplo sistema teranóstico do Térbio (¹⁴⁹Tb, ¹⁵²Tb, ¹⁵⁵Tb e ¹⁶¹Tb) combinando diagnóstico PET/SPECT e terapia alfa/beta/Auger.",
      "Sensores magneto-ópticos e transdutores médicos."
    ]
  },
  {
    numeroAtomico: 66, simbolo: "Dy", nome: "Disprósio", massaAtomica: 162.50, eletronsValencia: 2, linha: 9, coluna: 12, themeColor: "#fde047", distribuicaoEletronica: [2, 8, 18, 28, 8, 2],
    usosNotaveis: [
      "Dopante principal nos dosímetros termoluminescentes de Sulfato de Cálcio (CaSO₄:Dy) usados na monitoração ocupacional de proteção radiológica.",
      "Macroagregados de Disprósio-165 (¹⁶⁵Dy) para radiossinoviortese (tratamento radionuclídico de sinovites articulares).",
      "Agentes experimentais de contraste de susceptibilidade (T2*) para Ressonância Magnética de ultra-alto campo."
    ]
  },
  {
    numeroAtomico: 67, simbolo: "Ho", nome: "Hólmio", massaAtomica: 164.93, eletronsValencia: 2, linha: 9, coluna: 13, themeColor: "#fbbf24", distribuicaoEletronica: [2, 8, 18, 29, 8, 2],
    usosNotaveis: [
      "Microesferas de Ácido Poli-L-Lático marcadas com Hólmio-166 (¹⁶⁶Ho) para radioembolização hepática (visível tanto em SPECT quanto em RM).",
      "Laser cirúrgico de Hólmio (Ho:YAG) amplamente empregado em urologia para litotripsia de cálculos renais e enucleação prostática.",
      "Padrões de calibração de comprimento de onda em espectrofotômetros clínicos."
    ]
  },
  {
    numeroAtomico: 68, simbolo: "Er", nome: "Érbio", massaAtomica: 167.26, eletronsValencia: 2, linha: 9, coluna: 14, themeColor: "#f472b6", distribuicaoEletronica: [2, 8, 18, 30, 8, 2],
    usosNotaveis: [
      "Citrato de Érbio-169 (¹⁶⁹Er, emissor beta de curto alcance) para radiossinoviortese de pequenas articulações das mãos e pés.",
      "Filtros de terras raras à base de Érbio em equipamentos de raios X diagnósticos para otimização espectral e redução de dose.",
      "Lasers médicos de Er:YAG para procedimentos dermatológicos e odontológicos."
    ]
  },
  {
    numeroAtomico: 69, simbolo: "Tm", nome: "Túlio", massaAtomica: 168.93, eletronsValencia: 2, linha: 9, coluna: 15, themeColor: "#3b82f6", distribuicaoEletronica: [2, 8, 18, 31, 8, 2],
    usosNotaveis: [
      "Fontes seladas de Túlio-170 (¹⁷⁰Tm, 84 keV) em equipamentos portáteis de gamagrafia industrial para ligas leves e paredes finas.",
      "Ativador em dosímetros termoluminescentes (CaSO₄:Tm e LiF:Mg,Cu,P) para dosimetria pessoal e ambiental.",
      "Lasers cirúrgicos de fibra de Túlio para ablação precisa de tecidos moles com mínima penetração térmica."
    ]
  },
  {
    numeroAtomico: 70, simbolo: "Yb", nome: "Itérbio", massaAtomica: 173.05, eletronsValencia: 2, linha: 9, coluna: 16, themeColor: "#4ade80", distribuicaoEletronica: [2, 8, 18, 32, 8, 2],
    usosNotaveis: [
      "Fontes de Itérbio-169 (¹⁶⁹Yb) para gamagrafia industrial em espaços confinados e braquiterapia de alta taxa de dose (HDR) com menor necessidade de blindagem.",
      "Radiofármaco ¹⁶⁹Yb-DTPA utilizado em cisternografia radionuclídica e avaliação de filtração glomerular.",
      "Nanopartículas de Itérbio (alto Z = 70) pesquisadas como agentes de contraste para Tomografia Computadorizada espectral."
    ]
  },
  {
    numeroAtomico: 71, simbolo: "Lu", nome: "Lutécio", massaAtomica: 174.97, eletronsValencia: 2, linha: 9, coluna: 17, themeColor: "#2dd4bf", distribuicaoEletronica: [2, 8, 18, 32, 9, 2],
    usosNotaveis: [
      "Lutécio-177 (¹⁷⁷Lu-PSMA e ¹⁷⁷Lu-DOTATATE): principal radionuclídeo teranóstico atual para terapia alvo de câncer de próstata metastático e tumores neuroendócrinos.",
      "Cristais cintiladores de Oxiortossilicato de Lutécio (LSO e LYSO) de alta densidade e resposta rápida nos detectores de PET-CT.",
      "Agente fotossensibilizador Texafirina de Lutécio em terapia fotodinâmica e radiossensibilização."
    ]
  },
  {
    numeroAtomico: 72, simbolo: "Hf", nome: "Háfnio", massaAtomica: 178.49, eletronsValencia: 2, linha: 6, coluna: 4, themeColor: "#e2e8f0", distribuicaoEletronica: [2, 8, 18, 32, 10, 2],
    usosNotaveis: [
      "Nanopartículas cristalinas de Óxido de Háfnio (NBTXR3) injetadas intratumoralmente como potencializadores físicos da radioterapia (aumentando a emissão local de elétrons).",
      "Filtros adicionais de Háfnio em feixes de raios X diagnósticos.",
      "Barras de controle absorvedoras de nêutrons em reatores nucleares de produção de radioisótopos."
    ]
  },
  {
    numeroAtomico: 73, simbolo: "Ta", nome: "Tântalo", massaAtomica: 180.95, eletronsValencia: 2, linha: 6, coluna: 5, themeColor: "#60a5fa", distribuicaoEletronica: [2, 8, 18, 32, 11, 2],
    usosNotaveis: [
      "Marcadores radiopacos de Tântalo implantados cirurgicamente para delimitação tumoral no planejamento de radioterapia e protonterapia.",
      "Agente de contraste radiopaco em cimentos ósseos e agentes embólicos líquidos (Onyx) para neurorradiologia intervencionista.",
      "Alvos de conversão de feixes de elétrons em raios X de freamento (Bremsstrahlung) em aceleradores lineares."
    ]
  },
  {
    numeroAtomico: 74, simbolo: "W", nome: "Tungstênio", massaAtomica: 183.84, eletronsValencia: 2, linha: 6, coluna: 6, themeColor: "#fde68a", distribuicaoEletronica: [2, 8, 18, 32, 12, 2],
    usosNotaveis: [
      "1. Estruturação do alvo do ânodo e filamentos em tubos de raios X devido ao alto número atômico e ponto de fusão.",
      "2. Blindagem e colimadores em equipamentos de radioterapia e medicina nuclear.",
      "3. Componente de ligas em grades antidifusoras."
    ]
  },
  {
    numeroAtomico: 75, simbolo: "Re", nome: "Rênio", massaAtomica: 186.21, eletronsValencia: 2, linha: 6, coluna: 7, themeColor: "#86efac", distribuicaoEletronica: [2, 8, 18, 32, 13, 2],
    usosNotaveis: [
      "Liga de Tungstênio-Rênio (W-Re 5% a 10%) na pista focal de ânodos giratórios de tubos de raios X e TC para evitar fissuras térmicas.",
      "Radioisótopos Rênio-186 (¹⁸⁶Re) e Rênio-188 (¹⁸⁸Re, obtido via gerador ¹⁸⁸W/¹⁸⁸Re) para terapia paliativa óssea, radiossinoviortese e braquiterapia intravascular.",
      "Filamentos de alta durabilidade em espectrômetros de massa clínicos."
    ]
  },
  {
    numeroAtomico: 76, simbolo: "Os", nome: "Ósmio", massaAtomica: 190.23, eletronsValencia: 2, linha: 6, coluna: 8, themeColor: "#38bdf8", distribuicaoEletronica: [2, 8, 18, 32, 14, 2],
    usosNotaveis: [
      "Tetróxido de Ósmio (OsO₄) como agente contrastante elétron-denso em microscopia eletrônica de transmissão de biópsias médicas.",
      "Gerador experimental de Ósmio-191 / Irídio-191m (¹⁹¹Os/¹⁹¹ᵐIr) para angiocardiografia radionuclídica pediátrica de ultracurta duração.",
      "Ligas de altíssima densidade em contatos de marca-passos e válvulas."
    ]
  },
  {
    numeroAtomico: 77, simbolo: "Ir", nome: "Irídio", massaAtomica: 192.22, eletronsValencia: 2, linha: 6, coluna: 9, themeColor: "#818cf8", distribuicaoEletronica: [2, 8, 18, 32, 15, 2],
    usosNotaveis: [
      "Principal radioisótopo da Braquiterapia de Alta Taxa de Dose (HDR): microfontes de Irídio-192 (¹⁹²Ir) para tumores ginecológicos, de próstata, mama e esôfago.",
      "Fontes seladas de ¹⁹²Ir amplamente utilizadas em Gamagrafia Industrial para inspeção não destrutiva de soldas e dutos.",
      "Marcadores radiopacos de Platina-Irídio em cateteres de hemodinâmica e aplicadores de braquiterapia."
    ]
  },
  {
    numeroAtomico: 78, simbolo: "Pt", nome: "Platina", massaAtomica: 195.08, eletronsValencia: 1, linha: 6, coluna: 10, themeColor: "#f1f5f9", distribuicaoEletronica: [2, 8, 18, 32, 17, 1],
    usosNotaveis: [
      "Molas destacáveis (coils) de platina radiopacas para embolização de aneurismas cerebrais sob controle de fluoroscopia / angiografia digital.",
      "Revestimento de sementes de braquiterapia para filtrar emissões beta indesejadas e permitir apenas a passagem de fótons gama terapêuticos.",
      "Quimioterápicos derivados de platina (cisplatina, carboplatina) usados concomitantemente como potentes radiossensibilizadores na radioterapia."
    ]
  },
  {
    numeroAtomico: 79, simbolo: "Au", nome: "Ouro", massaAtomica: 196.97, eletronsValencia: 1, linha: 6, coluna: 11, themeColor: "#fbbf24", distribuicaoEletronica: [2, 8, 18, 32, 18, 1],
    usosNotaveis: [
      "Marcadores fiduciais de ouro puro (alto Z = 79) implantados na próstata e fígado para rastreamento tumoral em tempo real na Radioterapia Guiada por Imagem (IGRT / CyberKnife).",
      "Sementes de Ouro-198 (¹⁹⁸Au) em braquiterapia permanente e nanopartículas de ouro pesquisadas para amplificação de dose em radioterapia.",
      "Folhas de ativação de ouro para dosimetria de nêutrons térmicos."
    ]
  },
  {
    numeroAtomico: 80, simbolo: "Hg", nome: "Mercúrio", massaAtomica: 200.59, eletronsValencia: 2, linha: 6, coluna: 12, themeColor: "#00e5ff", distribuicaoEletronica: [2, 8, 18, 32, 18, 2],
    usosNotaveis: [
      "Iodeto de Mercúrio (HgI₂) em detectores semicondutores de raios X e radiação gama que operam à temperatura ambiente.",
      "Uso histórico dos isótopos ¹⁹⁷Hg e ²⁰³Hg nos primeiros exames de cintilografia renal e cerebral da medicina nuclear.",
      "Lâmpadas UV germicidas para descontaminação de cabines de biossegurança e radiofarmácia."
    ]
  },
  {
    numeroAtomico: 81, simbolo: "Tl", nome: "Tálio", massaAtomica: 204.38, eletronsValencia: 3, linha: 6, coluna: 13, themeColor: "#00ff44", distribuicaoEletronica: [2, 8, 18, 32, 18, 3],
    usosNotaveis: [
      "Cloreto de Tálio-201 (²⁰¹Tl) em cintilografia de perfusão e viabilidade miocárdica na cardiologia nuclear.",
      "Dopante ativador indispensável nos cristais cintiladores de NaI(Tl) e CsI(Tl) presentes em gama-câmaras e detectores de radiologia digital.",
      "Fontes beta de Tálio-204 (²⁰⁴Tl) para calibração de monitores de proteção radiológica."
    ]
  },
  {
    numeroAtomico: 82, simbolo: "Pb", nome: "Chumbo", massaAtomica: 207.2, eletronsValencia: 4, linha: 6, coluna: 14, themeColor: "#93c5fd", distribuicaoEletronica: [2, 8, 18, 32, 18, 4],
    usosNotaveis: [
      "Material padrão de Proteção Radiológica: aventais plumbíferos, protetores de tireoide, óculos plumbíferos, biombos, portas e vidros plumbíferos.",
      "Tiras absorvedoras (septos) nas grades antidifusoras Bucky/Potter-Bucky para barrar a radiação espalhada (Compton) e melhorar o contraste da imagem.",
      "Blindagem de castelos de chumbo, porta-seringas de radiofármacos e blocos de colimação (liga Cerrobend) em radioterapia."
    ]
  },
  {
    numeroAtomico: 83, simbolo: "Bi", nome: "Bismuto", massaAtomica: 208.98, eletronsValencia: 5, linha: 6, coluna: 15, themeColor: "#60a5fa", distribuicaoEletronica: [2, 8, 18, 32, 18, 5],
    usosNotaveis: [
      "Escudos protetores de Bismuto (mamas, olhos e tireoide) para redução seletiva de dose superficial em exames de Tomografia Computadorizada.",
      "Cristais cintiladores de Germanato de Bismuto (BGO - Bi₄Ge₃O₁₂) de alto poder de parada para detecção de fótons de 511 keV em PET.",
      "Radionuclídeos emissores alfa Bismuto-212 (²¹²Bi) e Bismuto-213 (²¹³Bi) para Terapia Alfa Alvo (TAT), além de ligas fusíveis (Cerrobend) em radioterapia."
    ]
  },
  {
    numeroAtomico: 84, simbolo: "Po", nome: "Polônio", massaAtomica: 209, eletronsValencia: 6, linha: 6, coluna: 16, themeColor: "#38bdf8", distribuicaoEletronica: [2, 8, 18, 32, 18, 6],
    usosNotaveis: [
      "Fontes alfa de Polônio-210 (²¹⁰Po) para calibração de detectores de contaminação alfa em proteção radiológica.",
      "Fontes de nêutrons de Polônio-Berílio (²¹⁰Po-Be) historicamente empregadas em pesquisa radiológica e ativação neutrônica.",
      "Eliminadores industriais de eletricidade estática em linhas de filmes e sensores."
    ]
  },
  {
    numeroAtomico: 85, simbolo: "At", nome: "Astato", massaAtomica: 210, eletronsValencia: 7, linha: 6, coluna: 17, themeColor: "#a855f7", distribuicaoEletronica: [2, 8, 18, 32, 18, 7],
    usosNotaveis: [
      "Astato-211 (²¹¹At, meia-vida de 7,2 h): um dos mais promissores emissores alfa para Terapia Alfa Alvo (TAT) contra micrometástases e tumores cerebrais.",
      "Comportamento químico halogênico similar ao iodo, permitindo marcação covalente estável de anticorpos monoclonais para radioimunoterapia.",
      "Emissão de raios X característicos de Polônio (77–92 keV) durante seu decaimento, possibilitando imagem cintilográfica de biodistribuição."
    ]
  },
  {
    numeroAtomico: 86, simbolo: "Rn", nome: "Radônio", massaAtomica: 222, eletronsValencia: 8, linha: 6, coluna: 18, themeColor: "#ef4444", distribuicaoEletronica: [2, 8, 18, 32, 18, 8],
    usosNotaveis: [
      "Principal foco de monitoração de proteção radiológica ambiental e ocupacional (²²²Rn), sendo a maior fonte natural de dose efetiva por inalação.",
      "Uso histórico de 'sementes de ouro com radônio' nas primeiras décadas da braquiterapia intersticial oncológica.",
      "Controle dosimétrico rigoroso em minas, clínicas subterrâneas e depósitos de rejeitos radioativos."
    ]
  },

  // Período 7 (com Actinídeos na linha 10)
  {
    numeroAtomico: 87, simbolo: "Fr", nome: "Frâncio", massaAtomica: 223, eletronsValencia: 1, linha: 7, coluna: 1, themeColor: "#ec4899", distribuicaoEletronica: [2, 8, 18, 32, 18, 8, 1],
    usosNotaveis: [
      "Produto intermediário de decaimento (Frâncio-221, ²²¹Fr, meia-vida de 4,9 min) na cadeia terapêutica in vivo do nanogerador de Actínio-225 (²²⁵Ac) na Terapia Alfa Alvo.",
      "Emissão gama de 218 keV do ²²¹Fr utilizada para monitorar por SPECT a biodistribuição em tratamentos com ²²⁵Ac.",
      "Estudos fundamentais de estrutura atômica e decaimento alfa em física médica."
    ]
  },
  {
    numeroAtomico: 88, simbolo: "Ra", nome: "Rádio", massaAtomica: 226, eletronsValencia: 2, linha: 7, coluna: 2, themeColor: "#ff0033", distribuicaoEletronica: [2, 8, 18, 32, 18, 8, 2],
    usosNotaveis: [
      "Dicloro de Rádio-223 (²²³Ra - Xofigo): emissor alfa calcimimético aprovado para tratamento de metástases ósseas de câncer de próstata resistente à castração.",
      "Marco histórico da radioterapia e da proteção radiológica: agulhas e tubos de Rádio-226 (²²⁶Ra) deram origem à braquiterapia (curieterapia).",
      "Alvo de Rádio-226 para produção em aceleradores de Actínio-225 (²²⁵Ac) destinado à medicina nuclear."
    ]
  },
  {
    numeroAtomico: 89, simbolo: "Ac", nome: "Actínio", massaAtomica: 227, eletronsValencia: 2, linha: 10, coluna: 3, themeColor: "#38bdf8", distribuicaoEletronica: [2, 8, 18, 32, 18, 9, 2],
    usosNotaveis: [
      "Actínio-225 (²²⁵Ac-PSMA e ²²⁵Ac-DOTATATE): radionuclídeo 'nanogerador' que emite 4 partículas alfa de alta transferência linear de energia (LET) para erradicação de metástases.",
      "Geradores de Actínio-225 / Bismuto-213 (²²⁵Ac/²¹³Bi) para fornecimento hospitalar de radiofármacos alfa.",
      "Radioimunoterapia de leucemias mieloides agudas com anticorpos marcados com ²²⁵Ac."
    ]
  },
  {
    numeroAtomico: 90, simbolo: "Th", nome: "Tório", massaAtomica: 232.04, eletronsValencia: 2, linha: 10, coluna: 4, themeColor: "#60a5fa", distribuicaoEletronica: [2, 8, 18, 32, 18, 10, 2],
    usosNotaveis: [
      "Tório-227 (²²⁷Th, progenitor do ²²³Ra) em Conjugados de Tório Alvo (TTCs) para radioimunoterapia alfa em oncologia.",
      "Filamentos de Tungstênio Toriado (W-ThO₂) em tubos de raios X e válvulas de potência para aumentar a emissão termiônica de elétrons.",
      "Referência histórica em radioproteção e radiobiologia pelo antigo contraste angiográfico Thorotrast (ThO₂)."
    ]
  },
  {
    numeroAtomico: 91, simbolo: "Pa", nome: "Protactínio", massaAtomica: 231.04, eletronsValencia: 2, linha: 10, coluna: 5, themeColor: "#34d399", distribuicaoEletronica: [2, 8, 18, 32, 20, 9, 2],
    usosNotaveis: [
      "Controle radioquímico e separação radiológica em rotas de produção de Actínio-225 e Urânio-230 para terapia alfa.",
      "Padrões de calibração radiométrica para espectrometria alfa e gama em laboratórios de proteção radiológica.",
      "Monitoração dosimétrica em ciclos de produção de radionuclídeos pesados."
    ]
  },
  {
    numeroAtomico: 92, simbolo: "U", nome: "Urânio", massaAtomica: 238.03, eletronsValencia: 2, linha: 10, coluna: 6, themeColor: "#84cc16", distribuicaoEletronica: [2, 8, 18, 32, 21, 9, 2],
    usosNotaveis: [
      "Urânio-235 (²³⁵U) como alvo de fissão em reatores de pesquisa para produzir a maior parte do Molibdênio-99 (⁹⁹Mo/⁹⁹ᵐTc) e Iodo-131 médicos do mundo.",
      "Urânio empobrecido (²³⁸U, altíssima densidade de 19,1 g/cm³ e Z = 92) utilizado como blindagem compacta em cabeçotes de teleterapia de ⁶⁰Co e irradiadores.",
      "Blindagem interna de projetores portáteis de Gamagrafia Industrial para fontes de Irídio-192 e Selênio-75."
    ]
  },
  {
    numeroAtomico: 93, simbolo: "Np", nome: "Netúnio", massaAtomica: 237, eletronsValencia: 2, linha: 10, coluna: 7, themeColor: "#22d3ee", distribuicaoEletronica: [2, 8, 18, 32, 22, 9, 2],
    usosNotaveis: [
      "Dosímetros de fissão e detectores de Netúnio-237 (²³⁷Np) para medição do espectro de nêutrons rápidos em proteção radiológica.",
      "Alvo de irradiação para produção de Plutônio-238 destinado a fontes de energia de dispositivos especiais.",
      "Padrão radiométrico em laboratórios de metrologia das radiações ionizantes."
    ]
  },
  {
    numeroAtomico: 94, simbolo: "Pu", nome: "Plutônio", massaAtomica: 244, eletronsValencia: 2, linha: 10, coluna: 8, themeColor: "#ef4444", distribuicaoEletronica: [2, 8, 18, 32, 24, 8, 2],
    usosNotaveis: [
      "Baterias termoelétricas de radioisótopos de Plutônio-238 (²³⁸Pu) utilizadas historicamente em marca-passos cardíacos de longuíssima duração.",
      "Fontes de nêutrons de Plutônio-Berílio (²³⁸Pu-Be / ²³⁹Pu-Be) para calibração de monitores de nêutrons em proteção radiológica.",
      "Controle rigoroso de dosimetria interna e bioensaio em radioproteção ocupacional."
    ]
  },
  {
    numeroAtomico: 95, simbolo: "Am", nome: "Amerício", massaAtomica: 243, eletronsValencia: 2, linha: 10, coluna: 9, themeColor: "#f43f5e", distribuicaoEletronica: [2, 8, 18, 32, 25, 8, 2],
    usosNotaveis: [
      "Fonte gama de baixa energia de Amerício-241 (²⁴¹Am, 59,5 keV) para calibração de detectores de proteção radiológica e medidores industriais de espessura/nível.",
      "Fontes de nêutrons de Amerício-Berílio (²⁴¹Am-Be) para perfilagem industrial, medidores de umidade/densidade de solos e calibração dosimétrica.",
      "Uso histórico em densitometria óssea por absorciometria de fótons e fluorescência de raios X."
    ]
  },
  {
    numeroAtomico: 96, simbolo: "Cm", nome: "Cúrio", massaAtomica: 247, eletronsValencia: 2, linha: 10, coluna: 10, themeColor: "#a855f7", distribuicaoEletronica: [2, 8, 18, 32, 25, 9, 2],
    usosNotaveis: [
      "Fontes de Cúrio-244 (²⁴⁴Cm) em espectrômetros de fluorescência de raios X (XRF) e analisadores industriais.",
      "Material alvo em reatores de alto fluxo para síntese de Califórnio-252 destinado a aplicações médicas e industriais.",
      "Fontes de calibração alfa em laboratórios de radioproteção."
    ]
  },
  {
    numeroAtomico: 97, simbolo: "Bk", nome: "Berquélio", massaAtomica: 247, eletronsValencia: 2, linha: 10, coluna: 11, themeColor: "#8b5cf6", distribuicaoEletronica: [2, 8, 18, 32, 27, 8, 2],
    usosNotaveis: [
      "Precursor em reatores de alto fluxo para a produção de Califórnio-252 (²⁵²Cf) usado em neutrongrafia e braquiterapia.",
      "Alvo em aceleradores de íons pesados para pesquisa de física nuclear e radioproteção de feixes intensos.",
      "Estudos de radiotoxicologia e quelação de actinídeos em medicina de emergência radiológica."
    ]
  },
  {
    numeroAtomico: 98, simbolo: "Cf", nome: "Califórnio", massaAtomica: 251, eletronsValencia: 2, linha: 10, coluna: 12, themeColor: "#22c55e", distribuicaoEletronica: [2, 8, 18, 32, 28, 8, 2],
    usosNotaveis: [
      "Califórnio-252 (²⁵²Cf, intenso emissor de nêutrons por fissão espontânea) em Braquiterapia por Nêutrons para tumores cervicais e cerebrais hipóxicos radiorresistentes.",
      "Fontes portáteis de ²⁵²Cf para Neutrongrafia Industrial (radiografia por nêutrons de componentes aeroespaciais, explosivos e turbinas).",
      "Padrão internacional para calibração de dosímetros pessoais de albedo e monitores de nêutrons em proteção radiológica."
    ]
  },
  {
    numeroAtomico: 99, simbolo: "Es", nome: "Einstênio", massaAtomica: 252, eletronsValencia: 2, linha: 10, coluna: 13, themeColor: "#3b82f6", distribuicaoEletronica: [2, 8, 18, 32, 29, 8, 2],
    usosNotaveis: [
      "Pesquisa de química de coordenação de actinídeos pesados para o desenvolvimento de agentes quelantes decorporadores em acidentes radiológicos.",
      "Estudos de efeitos radiobiológicos de emissores alfa de altíssima atividade específica.",
      "Calibração de detectores em experimentos de física nuclear."
    ]
  },
  {
    numeroAtomico: 100, simbolo: "Fm", nome: "Férmio", massaAtomica: 257, eletronsValencia: 2, linha: 10, coluna: 14, themeColor: "#ec4899", distribuicaoEletronica: [2, 8, 18, 32, 30, 8, 2],
    usosNotaveis: [
      "Estudos fundamentais de fissão espontânea e espectrometria alfa para modelagem de transporte de radiação.",
      "Validação de códigos computacionais de Monte Carlo (Geant4, MCNP) usados em física médica e proteção radiológica.",
      "Pesquisa radioquímica de elementos transurânicos em células blindadas."
    ]
  },
  {
    numeroAtomico: 101, simbolo: "Md", nome: "Mendelévio", massaAtomica: 258, eletronsValencia: 2, linha: 10, coluna: 15, themeColor: "#d946ef", distribuicaoEletronica: [2, 8, 18, 32, 31, 8, 2],
    usosNotaveis: [
      "Modelagem da química de estados de oxidação (+2/+3) de actinídeos aplicada ao desenvolvimento de ligantes para radiofármacos.",
      "Ensaios de espectrometria de partículas alfa em detectores de barreira de superfície de silício.",
      "Protocolos de segurança radiológica em aceleradores cíclotrons e lineares de íons pesados."
    ]
  },
  {
    numeroAtomico: 102, simbolo: "No", nome: "Nobélio", massaAtomica: 259, eletronsValencia: 2, linha: 10, coluna: 16, themeColor: "#f97316", distribuicaoEletronica: [2, 8, 18, 32, 32, 8, 2],
    usosNotaveis: [
      "Calibração e teste de separadores eletromagnéticos de recuo e detectores de silício em feixes de aceleradores.",
      "Estudos de transferência linear de energia (LET) de partículas alfa de alta energia.",
      "Desenvolvimento de blindagens para alvos submetidos a feixes de íons pesados."
    ]
  },
  {
    numeroAtomico: 103, simbolo: "Lr", nome: "Laurêncio", massaAtomica: 266, eletronsValencia: 3, linha: 10, coluna: 17, themeColor: "#14b8a6", distribuicaoEletronica: [2, 8, 18, 32, 32, 8, 3],
    usosNotaveis: [
      "Investigação de efeitos relativísticos em camadas eletrônicas usada no aperfeiçoamento de modelos de interação da radiação com a matéria.",
      "Instrumentação de detecção alfa-gama coincidente de alta sensibilidade.",
      "Segurança radiológica em laboratórios de aceleradores de partículas."
    ]
  },
  {
    numeroAtomico: 104, simbolo: "Rf", nome: "Rutherfórdio", massaAtomica: 267, eletronsValencia: 2, linha: 7, coluna: 4, themeColor: "#38bdf8", distribuicaoEletronica: [2, 8, 18, 32, 32, 10, 2],
    usosNotaveis: [
      "Desenvolvimento de cromatografia radioquímica automatizada rápida aplicável a módulos de síntese de radiofármacos de meia-vida curta.",
      "Detectores semicondutores pixelados para rastreamento de cadeias de decaimento alfa.",
      "Monitoração radiológica de nêutrons e raios gama prontos em salas de alvo de aceleradores."
    ]
  },
  {
    numeroAtomico: 105, simbolo: "Db", nome: "Dúbnio", massaAtomica: 268, eletronsValencia: 2, linha: 7, coluna: 5, themeColor: "#60a5fa", distribuicaoEletronica: [2, 8, 18, 32, 32, 11, 2],
    usosNotaveis: [
      "Aperfeiçoamento de sistemas automatizados de transporte capilar e separação radioquímica sem exposição do operador (ALARA).",
      "Espectrometria de partículas alfa e fragmentos de fissão em detectores de estado sólido.",
      "Validação de modelos de blindagem em aceleradores de íons pesados."
    ]
  },
  {
    numeroAtomico: 106, simbolo: "Sg", nome: "Seabórgio", massaAtomica: 269, eletronsValencia: 2, linha: 7, coluna: 6, themeColor: "#818cf8", distribuicaoEletronica: [2, 8, 18, 32, 32, 12, 2],
    usosNotaveis: [
      "Homenagem a Glenn Seaborg, codescobridor do Tecnécio-99m, Iodo-131, Cobalto-60 e Césio-137 — pilares da medicina nuclear e da radioterapia.",
      "Tecnologia de detectores criogênicos gasosos e de silício para identificação de eventos únicos de decaimento.",
      "Engenharia de proteção radiológica em instalações de feixes radioativos."
    ]
  },
  {
    numeroAtomico: 107, simbolo: "Bh", nome: "Bóhrio", massaAtomica: 270, eletronsValencia: 2, linha: 7, coluna: 7, themeColor: "#a78bfa", distribuicaoEletronica: [2, 8, 18, 32, 32, 13, 2],
    usosNotaveis: [
      "Homenagem a Niels Bohr, cujo modelo atômico de camadas fundamenta a emissão de raios X característicos no diagnóstico por imagem.",
      "Sistemas de detecção de decaimento alfa em tempo real com resolução de microssegundos.",
      "Parâmetros nucleares aplicados a bancos de dados internacionais de dosimetria e física das radiações."
    ]
  },
  {
    numeroAtomico: 108, simbolo: "Hs", nome: "Hássio", massaAtomica: 277, eletronsValencia: 2, linha: 7, coluna: 8, themeColor: "#c084fc", distribuicaoEletronica: [2, 8, 18, 32, 32, 14, 2],
    usosNotaveis: [
      "Desenvolvimento de matrizes de detectores de silício em geometria 4π (box detectors) para espectrometria alfa de altíssima eficiência.",
      "Pesquisa em aceleradores do GSI (Darmstadt), centro pioneiro na radioterapia clínica com feixes de íons de carbono.",
      "Proteção radiológica avançada contra campos mistos de nêutrons e radiação gama."
    ]
  },
  {
    numeroAtomico: 109, simbolo: "Mt", nome: "Meitnério", massaAtomica: 278, eletronsValencia: 2, linha: 7, coluna: 9, themeColor: "#e879f9", distribuicaoEletronica: [2, 8, 18, 32, 32, 15, 2],
    usosNotaveis: [
      "Homenagem a Lise Meitner, codescobridora da fissão nuclear (que viabiliza a produção de ⁹⁹Mo/⁹⁹ᵐTc) e estudiosa do efeito Auger usado na terapia radionuclídica.",
      "Instrumentação eletrônica nuclear de baixo ruído para detecção de partículas carregadas.",
      "Simulação de transporte de radiação em códigos de física médica."
    ]
  },
  {
    numeroAtomico: 110, simbolo: "Ds", nome: "Darmstádtio", massaAtomica: 281, eletronsValencia: 2, linha: 7, coluna: 10, themeColor: "#f472b6", distribuicaoEletronica: [2, 8, 18, 32, 32, 17, 1],
    usosNotaveis: [
      "Sintetizado no acelerador UNILAC/GSI, cuja tecnologia de controle de feixe em varredura (raster scanning) originou a hadronterapia oncológica moderna.",
      "Detectores sensíveis à posição para reconstrução de trajetórias de partículas ionizantes.",
      "Protocolos de intertravamento e segurança radiológica em aceleradores."
    ]
  },
  {
    numeroAtomico: 111, simbolo: "Rg", nome: "Roentgênio", massaAtomica: 282, eletronsValencia: 1, linha: 7, coluna: 11, themeColor: "#fbbf24", distribuicaoEletronica: [2, 8, 18, 32, 32, 18, 1],
    usosNotaveis: [
      "Nomeado em homenagem a Wilhelm Conrad Röntgen, descobridor dos Raios X (1895) e pai da Radiologia Médica e Industrial.",
      "Avanços em detectores de raios X característicos de camadas L e M de elementos superpesados.",
      "Referência histórica e científica na metrologia de exposição à radiação ionizante."
    ]
  },
  {
    numeroAtomico: 112, simbolo: "Cn", nome: "Copernício", massaAtomica: 285, eletronsValencia: 2, linha: 7, coluna: 12, themeColor: "#2dd4bf", distribuicaoEletronica: [2, 8, 18, 32, 32, 18, 2],
    usosNotaveis: [
      "Termocromatografia criogênica acoplada a detectores PIN de silício para caracterização de radioisótopos voláteis.",
      "Desenvolvimento de eletrônica digital rápida (FPGA) aplicada também ao processamento de sinais em PET e SPECT.",
      "Monitoração radiológica de feixes intensos em instalações de cíclotrons."
    ]
  },
  {
    numeroAtomico: 113, simbolo: "Nh", nome: "Nihônio", massaAtomica: 286, eletronsValencia: 3, linha: 7, coluna: 13, themeColor: "#34d399", distribuicaoEletronica: [2, 8, 18, 32, 32, 18, 3],
    usosNotaveis: [
      "Pesquisado em aceleradores RIKEN, cuja infraestrutura de cíclotrons também impulsiona a produção de Astato-211 (²¹¹At) para terapia alfa do câncer.",
      "Sistemas de separadores preenchidos a gás (GARIS) e detectores de recuo sensíveis à posição.",
      "Blindagem de concreto pesado e parafina borada em bunkers de aceleradores."
    ]
  },
  {
    numeroAtomico: 114, simbolo: "Fl", nome: "Fleróvio", massaAtomica: 289, eletronsValencia: 4, linha: 7, coluna: 14, themeColor: "#94a3b8", distribuicaoEletronica: [2, 8, 18, 32, 32, 18, 4],
    usosNotaveis: [
      "Tecnologia de alvos rotativos refrigerados de alta potência, análoga à engenharia térmica de ânodos giratórios em tubos de TC.",
      "Detectores semicondutores de múltiplas faixas para discriminação de partículas alfa e pósitrons.",
      "Modelagem de seção de choque nuclear e proteção radiológica em aceleradores."
    ]
  },
  {
    numeroAtomico: 115, simbolo: "Mc", nome: "Moscóvio", massaAtomica: 290, eletronsValencia: 5, linha: 7, coluna: 15, themeColor: "#fb923c", distribuicaoEletronica: [2, 8, 18, 32, 32, 18, 5],
    usosNotaveis: [
      "Espectrometria alfa-fóton combinada usando detectores de Germânio Hiperpuro (HPGe) ao redor de câmaras de detecção de silício.",
      "Algoritmos de rejeição de fundo radiológico aplicados à instrumentação nuclear de baixa contagem.",
      "Engenharia de radioproteção para alvos de Amerício em cíclotrons."
    ]
  },
  {
    numeroAtomico: 116, simbolo: "Lv", nome: "Livermório", massaAtomica: 293, eletronsValencia: 6, linha: 7, coluna: 16, themeColor: "#f87171", distribuicaoEletronica: [2, 8, 18, 32, 32, 18, 6],
    usosNotaveis: [
      "Simulações de transporte de radiação e dosimetria computacional desenvolvidas em laboratórios nacionais de física das radiações.",
      "Detectores de estado sólido de alta pureza resistentes a danos por radiação intensa.",
      "Sistemas de contenção em luvas (gloveboxes) com pressão negativa para manipulação de emissores alfa."
    ]
  },
  {
    numeroAtomico: 117, simbolo: "Ts", nome: "Tenessino", massaAtomica: 294, eletronsValencia: 7, linha: 7, coluna: 17, themeColor: "#c084fc", distribuicaoEletronica: [2, 8, 18, 32, 32, 18, 7],
    usosNotaveis: [
      "Produção do alvo no Reator de Alto Fluxo (HFIR/ORNL), instalação que também produz Califórnio-252, Lutécio-177 e Actínio-225 para radioterapia mundial.",
      "Estudo das propriedades halogênicas pesadas em paralelo à radioquímica do Astato-211 e Iodo-131.",
      "Protocolos de células quentes com telemanipuladores e visores de vidro plumbífero de alta espessura."
    ]
  },
  {
    numeroAtomico: 118, simbolo: "Og", nome: "Oganessônio", massaAtomica: 294, eletronsValencia: 8, linha: 7, coluna: 18, themeColor: "#38bdf8", distribuicaoEletronica: [2, 8, 18, 32, 32, 18, 8],
    usosNotaveis: [
      "Cálculos relativísticos de estrutura eletrônica de alto Z (Z = 118) que refinam as tabelas de seção de choque fotoelétrica e de freamento em física radiológica.",
      "Instrumentação de detecção de cadeias de decaimento alfa sequenciais e fissão espontânea.",
      "Estado da arte em engenharia de alvos, blindagem de nêutrons rápidos e proteção radiológica em aceleradores."
    ]
  }
];

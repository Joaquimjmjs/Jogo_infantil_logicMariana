export const gameTypes = {
  sequences: {
    title: 'Sequências e Padrões',
    desc: 'Complete a sequência usando a lógica!',
    color: '#8b5cf6',
    subgroups: [
      { id: 'colors', title: 'Cores', icon: '🎨' },
      { id: 'numbers', title: 'Números', icon: '🔢' },
      { id: 'shapes', title: 'Formas', icon: '🔷' }
    ]
  },
  flashcards: {
    title: 'Cartões de Memória',
    desc: 'Aprenda com flashcards interativos!',
    color: '#f97316',
    subgroups: [
      { id: 'animals', title: 'Animais', icon: '🐾' },
      { id: 'food', title: 'Comidas', icon: '🍎' },
      { id: 'colors', title: 'Cores', icon: '🌈' },
      { id: 'numbers', title: 'Números', icon: '🔢' },
      { id: 'shapes', title: 'Formas', icon: '🔷' }
    ]
  },
  quiz: {
    title: 'Quiz Divertido',
    desc: 'Teste seus conhecimentos!',
    color: '#06b6d4',
    subgroups: [
      { id: 'science', title: 'Ciências', icon: '🔬' },
      { id: 'geography', title: 'Geografia', icon: '🌍' },
      { id: 'history', title: 'História', icon: '📜' }
    ]
  },
  oddOne: {
    title: 'O que Sobra?',
    desc: 'Identifique o item diferente!',
    color: '#ec4899',
    subgroups: [
      { id: 'food', title: 'Comida', icon: '🍎' },
      { id: 'animals', title: 'Animais', icon: '🐾' },
      { id: 'objects', title: 'Objetos', icon: '📦' }
    ]
  },
  trueFalse: {
    title: 'Verdade ou Mentira',
    desc: 'Descubra qual afirmação é verdadeira!',
    color: '#f59e0b',
    subgroups: [
      { id: 'science', title: 'Ciências', icon: '🔬' },
      { id: 'math', title: 'Matemática', icon: '➕' },
      { id: 'geography', title: 'Geografia', icon: '🌍' }
    ]
  },
  progressions: {
    title: 'Progressões Numéricas',
    desc: 'Continue a sequência numérica!',
    color: '#3b82f6',
    subgroups: [
      { id: 'addition', title: 'Soma', icon: '➕' },
      { id: 'subtraction', title: 'Subtração', icon: '➖' },
      { id: 'multiplication', title: 'Multiplicação', icon: '✖️' }
    ]
  },
  logicProblems: {
    title: 'Problemas de Lógica',
    desc: 'Resolva problemas usando a lógica!',
    color: '#10b981',
    subgroups: [
      { id: 'word', title: 'Problemas Verbais', icon: '📝' },
      { id: 'logic', title: 'Raciocínio', icon: '🧠' }
    ]
  },
  math: {
    title: 'Matemática',
    desc: 'Resolva as operações matemáticas!',
    color: '#6366f1',
    subgroups: [
      { id: 'addition', title: 'Adição', icon: '➕' },
      { id: 'subtraction', title: 'Subtração', icon: '➖' },
      { id: 'multiplication', title: 'Multiplicação', icon: '✖️' },
      { id: 'division', title: 'Divisão', icon: '➗' }
    ]
  },
  shapes: {
    title: 'Figuras Geométricas',
    desc: 'Conte e identifique as formas!',
    color: '#14b8a6',
    subgroups: [
      { id: 'identify', title: 'Identificação', icon: '🔍' },
      { id: 'count', title: 'Contagem', icon: '🔢' }
    ]
  },
  spatial: {
    title: 'Visão Espacial',
    desc: 'Desafios de girar e montar!',
    color: '#f43f5e',
    subgroups: [
      { id: 'rotate', title: 'Rotação', icon: '🔄' },
      { id: 'fold', title: 'Dobramento', icon: '📃' }
    ]
  },
  algorithms: {
    title: 'Algoritmos',
    desc: 'Siga os passos e encontre o caminho!',
    color: '#8b5cf6',
    subgroups: [
      { id: 'directions', title: 'Direções', icon: '🧭' },
      { id: 'sequence', title: 'Sequência', icon: '📍' }
    ]
  },
  weights: {
    title: 'Pesos e Medidas',
    desc: 'Use a balança para descobrir o mais pesado!',
    color: '#eab308',
    subgroups: [
      { id: 'comparison', title: 'Comparação', icon: '⚖️' },
      { id: 'balance', title: 'Balança', icon: '🧮' }
    ]
  },
  puzzles: {
    title: 'Quebra-cabeças',
    desc: 'Montar e resolver puzzles!',
    color: '#06b6d4',
    subgroups: [
      { id: 'patterns', title: 'Padrões', icon: '🧩' },
      { id: 'complete', title: 'Completar', icon: '✅' }
    ]
  },
  science: {
    title: 'Ciências Naturais',
    desc: 'Aprenda sobre natureza e ciência!',
    color: '#22c55e',
    subgroups: [
      { id: 'nature', title: 'Natureza', icon: '🌿' },
      { id: 'animals', title: 'Animais', icon: '🐾' },
      { id: 'weather', title: 'Clima', icon: '☀️' }
    ]
  },
  magicCreatures: {
    title: 'Criaturas Mágicas',
    desc: 'Descubra o mundo mágico!',
    color: '#a855f7',
    subgroups: [
      { id: 'fantasy', title: 'Fantasia', icon: '🦄' },
      { id: 'mythical', title: 'Míticos', icon: '🐉' }
    ]
  },
  memory: {
    title: 'Jogos de Memória',
    desc: 'Lembre-se e acerte!',
    color: '#f97316',
    subgroups: [
      { id: 'recall', title: 'Lembrar', icon: '🧠' },
      { id: 'sequence', title: 'Sequência', icon: '📝' }
    ]
  },
  spatial3d: {
    title: 'Pensamento 3D',
    desc: 'Desafios com formas e espacialidade!',
    color: '#0ea5e9',
    subgroups: [
      { id: 'shapes', title: 'Formas 3D', icon: '📦' },
      { id: 'faces', title: 'Faces e Arestas', icon: '🔷' }
    ]
  },
  imageLogic: {
    title: 'Complete a Imagem',
    desc: 'Complete a sequência com a imagem correta!',
    color: '#f43f5e',
    subgroups: [
      { id: 'animals', title: 'Animais', icon: '🐾' },
      { id: 'food', title: 'Comidas', icon: '🍎' }
    ]
  },
  oddOneImage: {
    title: 'Qual Não Pertence',
    desc: 'Identifique o objeto diferente com imagens!',
    color: '#8b5cf6',
    subgroups: [
      { id: 'fruits', title: 'Frutas', icon: '🍓' },
      { id: 'animals', title: 'Animais', icon: '🦁' }
    ]
  },
  visualPattern: {
    title: 'Padrão Visual',
    desc: 'Descubra o padrão visual e continue a sequência!',
    color: '#10b981',
    subgroups: [
      { id: 'animals', title: 'Animais', icon: '🐕' },
      { id: 'shapes', title: 'Formas', icon: '🔴' }
    ]
  }
};

export const levels = [
  { id: 1, category: 'logic', type: 'sequences', subgroup: 'colors', title: 'Sequências de Cores', stars: 3 },
  { id: 2, category: 'logic', type: 'sequences', subgroup: 'numbers', title: 'Sequências Numéricas', stars: 3 },
  { id: 3, category: 'logic', type: 'oddOne', subgroup: 'food', title: 'O que Sobra?', stars: 3 },
  { id: 4, category: 'world', type: 'trueFalse', subgroup: 'science', title: 'Verdade ou Mentira', stars: 3 },
  { id: 5, category: 'math', type: 'progressions', subgroup: 'addition', title: 'Progressões', stars: 3 },
  { id: 6, category: 'logic', type: 'logicProblems', subgroup: 'word', title: 'Problemas de Lógica', stars: 3 },
  { id: 7, category: 'math', type: 'math', subgroup: 'addition', title: 'Matemática - Soma', stars: 3 },
  { id: 8, category: 'space', type: 'shapes', subgroup: 'identify', title: 'Figuras Geométricas', stars: 3 },
  { id: 9, category: 'space', type: 'spatial', subgroup: 'rotate', title: 'Visão Espacial', stars: 2 },
  { id: 10, category: 'logic', type: 'algorithms', subgroup: 'directions', title: 'Algoritmos', stars: 1 },
  { id: 11, category: 'math', type: 'weights', subgroup: 'comparison', title: 'Pesos e Balanças', stars: 0 },
  { id: 12, category: 'puzzle', type: 'puzzles', subgroup: 'patterns', title: 'Quebra-cabeças', stars: 3 },
  { id: 13, category: 'science', type: 'science', subgroup: 'nature', title: 'Ciências Naturais', stars: 3 },
  { id: 14, category: 'magic', type: 'magicCreatures', subgroup: 'fantasy', title: 'Criaturas Mágicas', stars: 3 },
  { id: 15, category: 'memory', type: 'memory', subgroup: 'recall', title: 'Jogos de Memória', stars: 2 },
  { id: 16, category: 'space3d', type: 'spatial3d', subgroup: 'shapes', title: 'Pensamento 3D', stars: 3 },
  { id: 17, category: 'memory', type: 'flashcards', subgroup: 'animals', title: 'Flashcards - Animais', stars: 3 },
  { id: 18, category: 'memory', type: 'flashcards', subgroup: 'food', title: 'Flashcards - Comidas', stars: 3 },
  { id: 19, category: 'memory', type: 'flashcards', subgroup: 'colors', title: 'Flashcards - Cores', stars: 3 },
  { id: 20, category: 'memory', type: 'flashcards', subgroup: 'numbers', title: 'Flashcards - Números', stars: 2 },
  { id: 21, category: 'memory', type: 'flashcards', subgroup: 'shapes', title: 'Flashcards - Formas', stars: 1 },
  { id: 22, category: 'logic', type: 'quiz', subgroup: 'science', title: 'Quiz de Ciências', stars: 3 },
  { id: 23, category: 'world', type: 'quiz', subgroup: 'geography', title: 'Quiz de Geografia', stars: 3 },
  { id: 24, category: 'world', type: 'quiz', subgroup: 'history', title: 'Quiz de História', stars: 2 },
  { id: 25, category: 'logic', type: 'imageLogic', subgroup: 'animals', title: 'Complete a Imagem - Animais', stars: 3 },
  { id: 26, category: 'logic', type: 'imageLogic', subgroup: 'food', title: 'Complete a Imagem - Comidas', stars: 3 },
  { id: 27, category: 'logic', type: 'oddOneImage', subgroup: 'fruits', title: 'Qual Não Pertence - Frutas', stars: 3 },
  { id: 28, category: 'logic', type: 'oddOneImage', subgroup: 'animals', title: 'Qual Não Pertence - Animais', stars: 3 },
  { id: 29, category: 'logic', type: 'visualPattern', subgroup: 'animals', title: 'Padrão Visual - Animais', stars: 3 },
  { id: 30, category: 'logic', type: 'visualPattern', subgroup: 'shapes', title: 'Padrão Visual - Formas', stars: 3 }
];

export const shapes = {
  circle: '<svg viewBox="0 0 100 100" class="shape-svg"><circle cx="50" cy="50" r="40" fill="#ef4444"/></svg>',
  square: '<svg viewBox="0 0 100 100" class="shape-svg"><rect x="15" y="15" width="70" height="70" fill="#3b82f6"/></svg>',
  triangle: '<svg viewBox="0 0 100 100" class="shape-svg"><polygon points="50,15 85,85 15,85" fill="#22c55e"/></svg>',
  rectangle: '<svg viewBox="0 0 100 100" class="shape-svg"><rect x="10" y="25" width="80" height="50" fill="#f59e0b"/></svg>',
  star: '<svg viewBox="0 0 100 100" class="shape-svg"><polygon points="50,5 61,35 95,35 68,55 79,85 50,65 21,85 32,55 5,35 39,35" fill="#eab308"/></svg>',
  hexagon: '<svg viewBox="0 0 100 100" class="shape-svg"><polygon points="50,5 90,27 90,73 50,95 10,73 10,27" fill="#8b5cf6"/></svg>',
  pentagon: '<svg viewBox="0 0 100 100" class="shape-svg"><polygon points="50,5 95,38 77,92 23,92 5,38" fill="#ec4899"/></svg>',
  diamond: '<svg viewBox="0 0 100 100" class="shape-svg"><polygon points="50,10 90,50 50,90 10,50" fill="#14b8a6"/></svg>',
  oval: '<svg viewBox="0 0 100 100" class="shape-svg"><ellipse cx="50" cy="50" rx="40" ry="25" fill="#f43f5e"/></svg>',
  heart: '<svg viewBox="0 0 100 100" class="shape-svg"><path d="M50 90 C10 60 0 40 25 25 C40 15 50 25 50 25 C50 25 60 15 75 25 C100 40 90 60 50 90" fill="#ec4899"/></svg>'
};

export const animals = {
  dog: '<svg viewBox="0 0 100 100" class="animal-svg"><text y="60" font-size="50">🐕</text></svg>',
  cat: '<svg viewBox="0 0 100 100" class="animal-svg"><text y="60" font-size="50">🐈</text></svg>',
  lion: '<svg viewBox="0 0 100 100" class="animal-svg"><text y="60" font-size="50">🦁</text></svg>',
  bird: '<svg viewBox="0 0 100 100" class="animal-svg"><text y="60" font-size="50">🐦</text></svg>',
  fish: '<svg viewBox="0 0 100 100" class="animal-svg"><text y="60" font-size="50">🐟</text></svg>',
  frog: '<svg viewBox="0 0 100 100" class="animal-svg"><text y="60" font-size="50">🐸</text></svg>',
  rabbit: '<svg viewBox="0 0 100 100" class="animal-svg"><text y="60" font-size="50">🐰</text></svg>',
  elephant: '<svg viewBox="0 0 100 100" class="animal-svg"><text y="60" font-size="50">🐘</text></svg>',
  monkey: '<svg viewBox="0 0 100 100" class="animal-svg"><text y="60" font-size="50">🐒</text></svg>',
  bear: '<svg viewBox="0 0 100 100" class="animal-svg"><text y="60" font-size="50">🐻</text></svg>'
};

export const imageAssets = {
  logic: {
    complete: {
      'gato-grande': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#fef3c7" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🐈</text><text x="50" y="25" font-size="12" text-anchor="middle" fill="#92400e">Grande</text></svg>',
      'gato-pequeno': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="25" width="50" height="50" fill="#fef3c7" rx="8"/><text x="50" y="60" font-size="30" text-anchor="middle">🐈</text><text x="50" y="20" font-size="10" text-anchor="middle" fill="#92400e">Pequeno</text></svg>',
      'cachorro-grande': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#dbeafe" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🐕</text><text x="50" y="25" font-size="12" text-anchor="middle" fill="#1e40af">Grande</text></svg>',
      'cachorro-pequeno': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="25" width="50" height="50" fill="#dbeafe" rx="8"/><text x="50" y="60" font-size="30" text-anchor="middle">🐕</text><text x="50" y="20" font-size="10" text-anchor="middle" fill="#1e40af">Pequeno</text></svg>',
      'casa': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#fce7f3" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🏠</text></svg>',
      'maca': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#fce7f3" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🍎</text></svg>',
      'bola': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#fce7f3" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">⚽</text></svg>',
      'elefante-grande': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#e0e7ff" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🐘</text><text x="50" y="25" font-size="12" text-anchor="middle" fill="#3730a3">Grande</text></svg>',
      'elefante-pequeno': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="25" width="50" height="50" fill="#e0e7ff" rx="8"/><text x="50" y="60" font-size="30" text-anchor="middle">🐘</text><text x="50" y="20" font-size="10" text-anchor="middle" fill="#3730a3">Pequeno</text></svg>',
      'leao-grande': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#fef3c7" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🦁</text><text x="50" y="25" font-size="12" text-anchor="middle" fill="#92400e">Grande</text></svg>',
      'leao-pequeno': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="25" width="50" height="50" fill="#fef3c7" rx="8"/><text x="50" y="60" font-size="30" text-anchor="middle">🦁</text><text x="50" y="20" font-size="10" text-anchor="middle" fill="#92400e">Pequeno</text></svg>',
      'peixe': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#fef3c7" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🐟</text></svg>',
      'passaro': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#fef3c7" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🐦</text></svg>',
      'sol': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#fef3c7" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">☀️</text></svg>',
      'cao-amarelo': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#fef9c3" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🐕</text><text x="50" y="25" font-size="10" text-anchor="middle" fill="#a16207">Amarelo</text></svg>',
      'cao-azul': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#dbeafe" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🐕</text><text x="50" y="25" font-size="10" text-anchor="middle" fill="#1e40af">Azul</text></svg>',
      'gato-amarelo': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#fef9c3" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🐈</text><text x="50" y="25" font-size="10" text-anchor="middle" fill="#a16207">Amarelo</text></svg>',
      'gato-azul': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#dbeafe" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🐈</text><text x="50" y="25" font-size="10" text-anchor="middle" fill="#1e40af">Azul</text></svg>',
      'peixe-verde': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#dcfce7" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🐟</text><text x="50" y="25" font-size="10" text-anchor="middle" fill="#15803d">Verde</text></svg>',
      'pato': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#fef3c7" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🦆</text></svg>',
      'estrela': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#fef3c7" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">⭐</text></svg>',
      'peixe-grande': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#e0f2fe" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🐟</text><text x="50" y="25" font-size="12" text-anchor="middle" fill="#0369a1">Grande</text></svg>',
      'peixe-pequeno': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="25" width="50" height="50" fill="#e0f2fe" rx="8"/><text x="50" y="60" font-size="30" text-anchor="middle">🐟</text><text x="50" y="20" font-size="10" text-anchor="middle" fill="#0369a1">Pequeno</text></svg>',
      'passaro-grande': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#e0f2fe" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🐦</text><text x="50" y="25" font-size="12" text-anchor="middle" fill="#0369a1">Grande</text></svg>',
      'passaro-pequeno': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="25" width="50" height="50" fill="#e0f2fe" rx="8"/><text x="50" y="60" font-size="30" text-anchor="middle">🐦</text><text x="50" y="20" font-size="10" text-anchor="middle" fill="#0369a1">Pequeno</text></svg>',
      'morango': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#fef3c7" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🍓</text></svg>',
      'arvore': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#fef3c7" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🌳</text></svg>',
      'carro': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="#fef3c7" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🚗</text></svg>'
    },
    oddOne: {
      'banana-outline': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="none" stroke="#854d0e" stroke-width="3" stroke-dasharray="5,5" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🍌</text></svg>',
      'pera-outline': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="none" stroke="#854d0e" stroke-width="3" stroke-dasharray="5,5" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🍐</text></svg>',
      'brinquedo-outline': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="5,5" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🧸</text></svg>',
      'maca-outline': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="none" stroke="#854d0e" stroke-width="3" stroke-dasharray="5,5" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🍎</text></svg>',
      'laranja-outline': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="none" stroke="#854d0e" stroke-width="3" stroke-dasharray="5,5" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🍊</text></svg>',
      'carro-outline': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="5,5" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🚗</text></svg>',
      'uva-outline': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="none" stroke="#854d0e" stroke-width="3" stroke-dasharray="5,5" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🍇</text></svg>',
      'morango-outline': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="none" stroke="#854d0e" stroke-width="3" stroke-dasharray="5,5" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">🍓</text></svg>',
      'livro-outline': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="5,5" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">📚</text></svg>',
      'bola-outline': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="10" width="80" height="80" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="5,5" rx="10"/><text x="50" y="65" font-size="50" text-anchor="middle">⚽</text></svg>'
    },
    patterns: {
      'cao-amarelo': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="40" fill="#fbbf24"/><text x="50" y="60" font-size="40" text-anchor="middle">🐕</text></svg>',
      'gato-verde': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="40" fill="#22c55e"/><text x="50" y="60" font-size="40" text-anchor="middle">🐈</text></svg>',
      'passaro-azul': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="40" fill="#3b82f6"/><text x="50" y="60" font-size="40" text-anchor="middle">🐦</text></svg>',
      'passaro-vermelho': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="40" fill="#ef4444"/><text x="50" y="60" font-size="40" text-anchor="middle">🐦</text></svg>',
      'peixe-laranja': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="40" fill="#f97316"/><text x="50" y="60" font-size="40" text-anchor="middle">🐟</text></svg>',
      'peixe-azul': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="40" fill="#0ea5e9"/><text x="50" y="60" font-size="40" text-anchor="middle">🐟</text></svg>',
      'coelho-branco': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="40" fill="#f8fafc"/><text x="50" y="60" font-size="40" text-anchor="middle">🐰</text></svg>',
      'coelho-cinza': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="40" fill="#94a3b8"/><text x="50" y="60" font-size="40" text-anchor="middle">🐰</text></svg>',
      'circulo-vermelho': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="40" fill="#ef4444"/></svg>',
      'quadrado-azul': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="20" width="60" height="60" fill="#3b82f6" rx="8"/></svg>',
      'triangulo-amarelo': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,15 85,85 15,85" fill="#eab308"/></svg>',
      'estrela-azul': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,5 61,35 95,35 68,55 79,85 50,65 21,85 32,55 5,35 39,35" fill="#3b82f6"/></svg>',
      'coracao-rosa': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 90 C10 60 0 40 25 25 C40 15 50 25 50 25 C50 25 60 15 75 25 C100 40 90 60 50 90" fill="#f472b6"/></svg>',
      'coracao-vermelho': '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 90 C10 60 0 40 25 25 C40 15 50 25 50 25 C50 25 60 15 75 25 C100 40 90 60 50 90" fill="#dc2626"/></svg>'
    }
  }
};

export const food = {
  apple: '<svg viewBox="0 0 100 100" class="food-svg"><text y="60" font-size="50">🍎</text></svg>',
  banana: '<svg viewBox="0 0 100 100" class="food-svg"><text y="60" font-size="50">🍌</text></svg>',
  grape: '<svg viewBox="0 0 100 100" class="food-svg"><text y="60" font-size="50">🍇</text></svg>',
  orange: '<svg viewBox="0 0 100 100" class="food-svg"><text y="60" font-size="50">🍊</text></svg>',
  carrot: '<svg viewBox="0 0 100 100" class="food-svg"><text y="60" font-size="50">🥕</text></svg>',
  pizza: '<svg viewBox="0 0 100 100" class="food-svg"><text y="60" font-size="50">🍕</text></svg>',
  burger: '<svg viewBox="0 0 100 100" class="food-svg"><text y="60" font-size="50">🍔</text></svg>',
  icecream: '<svg viewBox="0 0 100 100" class="food-svg"><text y="60" font-size="50">🍦</text></svg>',
  cake: '<svg viewBox="0 0 100 100" class="food-svg"><text y="60" font-size="50">🎂</text></svg>',
  cookie: '<svg viewBox="0 0 100 100" class="food-svg"><text y="60" font-size="50">🍪</text></svg>'
};

export const exercises = {
  sequences: {
    colors: [
      { id: 1, type: 'pattern', question: 'Qual vem depois?', items: ['🔴', '🔵', '🔴', '🔵', '❓'], answer: '🔴', options: ['🔴', '🔵', '🟢'], image: null },
      { id: 2, type: 'pattern', question: 'Complete o padrão de cores:', items: ['🟡', '🟠', '🟡', '🟠', '❓'], answer: '🟡', options: ['🟡', '🟠', '🔴'], image: null },
      { id: 3, type: 'pattern', question: 'Qual cor completa a sequência?', items: ['🟢', '🔵', '🟢', '🔵', '❓'], answer: '🟢', options: ['🟢', '🔵', '🟡'], image: null },
      { id: 4, type: 'pattern', question: 'Padrão: 🔴🟡🔴🟡?', answer: '🔴', options: ['🔴', '🟡', '🟠'], image: null },
      { id: 5, type: 'pattern', question: 'Continue: 🟣🩷🟣🩷?', answer: '🟣', options: ['🟣', '🩷', '🔵'], image: null },
      { id: 6, type: 'pattern', question: 'Qual cor falta no padrão?', items: ['🟠', '🟡', '🟠', '🟡', '❓'], answer: '🟠', options: ['🟠', '🔴', '🟢'], image: null },
      { id: 7, type: 'pattern', question: 'Sequência: ⚫⚪⚫⚪?', answer: '⚫', options: ['⚫', '⚪', '🟤'], image: null },
      { id: 8, type: 'pattern', question: 'Complete: 🟥🟧🟥🟧?', answer: '🟥', options: ['🟥', '🟧', '🟨'], image: null },
      { id: 9, type: 'pattern', question: 'Qual vem depois: 🔴🟠🔴🟠?', answer: '🔴', options: ['🔴', '🟠', '🟡'], image: null },
      { id: 10, type: 'pattern', question: 'Padrão: 🟢🔵🟢?', answer: '🔵', options: ['🟢', '🔵', '🟡'], image: null },
      { id: 11, type: 'pattern', question: 'Continue o padrão: 🔴🟡🔴🟡?', answer: '🔴', options: ['🔴', '🟡', '🟠'], image: null },
      { id: 12, type: 'pattern', question: 'Qual cor vem depois?', items: ['🟣', '🟣', '🟣', '🟣', '❓'], answer: '🟣', options: ['🟣', '🟥', '🟦'], image: null },
      { id: 13, type: 'pattern', question: 'Sequência: 🟢🟢🟡🟢🟢?', answer: '🟡', options: ['🟢', '🟡', '🟠'], image: null },
      { id: 14, type: 'pattern', question: 'Complete: 🔵🔵🔴🔵🔵?', answer: '🔴', options: ['🔵', '🔴', '🟢'], image: null },
      { id: 15, type: 'pattern', question: 'Qual vem depois: ❤️❤️💙❤️?', answer: '💙', options: ['❤️', '💙', '💚'], image: null },
      { id: 16, type: 'pattern', question: 'Padrão: ⬛⬜⬛⬜?', answer: '⬛', options: ['⬛', '⬜', '⚫'], image: null },
      { id: 17, type: 'pattern', question: 'Continue: 🟧🟨🟧🟨?', answer: '🟧', options: ['🟧', '🟨', '🟥'], image: null },
      { id: 18, type: 'pattern', question: 'Qual cor falta?', items: ['🟥', '🟦', '🟥', '🟦', '❓'], answer: '🟥', options: ['🟥', '🟦', '🟧'], image: null },
      { id: 19, type: 'pattern', question: 'Sequência: 🟡🟡🟠🟡🟡?', answer: '🟠', options: ['🟡', '🟠', '🟥'], image: null },
      { id: 20, type: 'pattern', question: 'Complete: 🔴🔴⚫🔴⚫?', answer: '🔴', options: ['🔴', '⚫', '⚪'], image: null },
      { id: 21, type: 'pattern', question: 'Qual vem depois: 💜💜🖤💜?', answer: '🖤', options: ['💜', '🖤', '🤎'], image: null },
      { id: 22, type: 'pattern', question: 'Padrão: 🟢🔵🟢🔵?', answer: '🟢', options: ['🟢', '🔵', '🟡'], image: null },
      { id: 23, type: 'pattern', question: 'Continue: ❤️💛❤️💛?', answer: '❤️', options: ['❤️', '💛', '💚'], image: null },
      { id: 24, type: 'pattern', question: 'Qual cor completa?', items: ['🟣', '💜', '🟣', '💜', '❓'], answer: '🟣', options: ['🟣', '💜', '🩷'], image: null },
      { id: 25, type: 'pattern', question: 'Sequência: ⬜⬛⬜⬛?', answer: '⬜', options: ['⬜', '⬛', '⚫'], image: null },
      { id: 26, type: 'pattern', question: 'Complete: 🔵🔴🔵🔴🔵?', answer: '🔴', options: ['🔵', '🔴', '🟢'], image: null },
      { id: 27, type: 'pattern', question: 'Qual vem depois: 🟠🟡🟠🟡?', answer: '🟠', options: ['🟠', '🟡', '🟢'], image: null },
      { id: 28, type: 'pattern', question: 'Padrão: 🟩🟩🟦🟩🟩?', answer: '🟦', options: ['🟩', '🟦', '🟧'], image: null },
      { id: 29, type: 'pattern', question: 'Continue: ⚪⚫⚪⚫?', answer: '⚪', options: ['⚪', '⚫', '⚫'], image: null },
      { id: 30, type: 'pattern', question: 'Qual elemento falta?', items: ['🟥', '🟧', '🟥', '🟧', '❓'], answer: '🟥', options: ['🟥', '🟧', '🟨'], image: null }
    ],
    numbers: [
      { id: 1, type: 'pattern', question: 'Qual é o próximo número?', items: ['2', '4', '6', '8', '?'], answer: '10', options: ['9', '10', '11'], image: null },
      { id: 2, type: 'pattern', question: 'Sequência: 5, 10, 15, 20, ?', answer: '25', options: ['24', '25', '30'], image: null },
      { id: 3, type: 'pattern', question: 'Qual número vem depois? 100, 200, 300, ?', answer: '400', options: ['350', '400', '500'], image: null },
      { id: 4, type: 'pattern', question: 'Sequência: 1, 3, 5, 7, ?', answer: '9', options: ['8', '9', '11'], image: null },
      { id: 5, type: 'pattern', question: 'Continue: 50, 45, 40, 35, ?', answer: '30', options: ['25', '30', '35'], image: null },
      { id: 6, type: 'pattern', question: 'Sequência: 11, 13, 15, 17, ?', answer: '19', options: ['18', '19', '20'], image: null },
      { id: 7, type: 'pattern', question: 'Complete: 4, 8, 12, 16, ?', answer: '20', options: ['18', '20', '22'], image: null },
      { id: 8, type: 'pattern', question: 'Qual número falta? 15, 20, 25, ?', answer: '30', options: ['28', '30', '35'], image: null },
      { id: 9, type: 'pattern', question: 'Continue: 3, 6, 9, 12, ?', answer: '15', options: ['14', '15', '16'], image: null },
      { id: 10, type: 'pattern', question: 'Sequência: 25, 30, 35, 40, ?', answer: '45', options: ['42', '45', '50'], image: null },
      { id: 11, type: 'pattern', question: 'Qual é o próximo? 7, 14, 21, 28, ?', answer: '35', options: ['32', '35', '42'], image: null },
      { id: 12, type: 'pattern', question: 'Continue: 9, 18, 27, 36, ?', answer: '45', options: ['42', '45', '54'], image: null },
      { id: 13, type: 'pattern', question: 'Sequência: 2, 5, 8, 11, ?', answer: '14', options: ['12', '14', '17'], image: null },
      { id: 14, type: 'pattern', question: 'Complete: 6, 12, 18, 24, ?', answer: '30', options: ['28', '30', '36'], image: null },
      { id: 15, type: 'pattern', question: 'Qual número vem depois? 13, 16, 19, 22, ?', answer: '25', options: ['23', '25', '28'], image: null },
      { id: 16, type: 'pattern', question: 'Sequência: 17, 19, 21, 23, ?', answer: '25', options: ['24', '25', '27'], image: null },
      { id: 17, type: 'pattern', question: 'Continue: 22, 24, 26, 28, ?', answer: '30', options: ['29', '30', '32'], image: null },
      { id: 18, type: 'pattern', question: 'Qual falta? 30, 35, 40, 45, ?', answer: '50', options: ['48', '50', '55'], image: null },
      { id: 19, type: 'pattern', question: 'Sequência: 8, 16, 24, 32, ?', answer: '40', options: ['36', '40', '48'], image: null },
      { id: 20, type: 'pattern', question: 'Complete: 14, 21, 28, 35, ?', answer: '42', options: ['40', '42', '49'], image: null },
      { id: 21, type: 'pattern', question: 'Qual vem depois? 11, 22, 33, 44, ?', answer: '55', options: ['50', '55', '66'], image: null },
      { id: 22, type: 'pattern', question: 'Continue: 5, 15, 25, 35, ?', answer: '45', options: ['40', '45', '55'], image: null },
      { id: 23, type: 'pattern', question: 'Sequência: 19, 23, 27, 31, ?', answer: '35', options: ['33', '35', '39'], image: null },
      { id: 24, type: 'pattern', question: 'Qual número falta? 27, 33, 39, 45, ?', answer: '51', options: ['48', '51', '54'], image: null },
      { id: 25, type: 'pattern', question: 'Continue: 16, 20, 24, 28, ?', answer: '32', options: ['30', '32', '36'], image: null },
      { id: 26, type: 'pattern', question: 'Sequência: 3, 7, 11, 15, ?', answer: '19', options: ['17', '19', '23'], image: null },
      { id: 27, type: 'pattern', question: 'Complete: 12, 18, 24, 30, ?', answer: '36', options: ['34', '36', '42'], image: null },
      { id: 28, type: 'pattern', question: 'Qual vem depois? 21, 28, 35, 42, ?', answer: '49', options: ['46', '49', '56'], image: null },
      { id: 29, type: 'pattern', question: 'Sequência: 10, 20, 30, 40, 50, ?', answer: '60', options: ['55', '60', '70'], image: null },
      { id: 30, type: 'pattern', question: 'Complete: 33, 36, 39, 42, ?', answer: '45', options: ['44', '45', '48'], image: null }
    ],
    shapes: [
      { id: 1, type: 'pattern', question: 'Complete a sequência de formas:', items: ['🟥', '🔺', '🟥', '🔺', '❓'], answer: '🟥', options: ['🟥', '🔺', '🟢'], image: null },
      { id: 2, type: 'pattern', question: 'Qual elemento completa o padrão?', items: ['⭐', '🌙', '⭐', '🌙', '❓'], answer: '⭐', options: ['⭐', '🌙', '☀️'], image: null },
      { id: 3, type: 'pattern', question: 'Padrão: ▲, ●, ▲, ●, ?', answer: '▲', options: ['▲', '●', '■'], image: null },
      { id: 4, type: 'pattern', question: 'Sequência: ⬛⬜⬛⬜?', answer: '⬛', options: ['⬛', '⬜', '⏺'], image: null },
      { id: 5, type: 'pattern', question: 'Continue: 💠🔶💠🔶?', answer: '💠', options: ['💠', '🔶', '🔷'], image: null },
      { id: 6, type: 'pattern', question: 'Qual forma falta?', items: ['🔴', '🔵', '🔴', '🔵', '❓'], answer: '🔴', options: ['🔴', '🔵', '🟢'], image: null },
      { id: 7, type: 'pattern', question: 'Padrão: ■◆■◆?', answer: '■', options: ['■', '◆', '●'], image: null },
      { id: 8, type: 'pattern', question: 'Sequência: ◆◇◆◇?', answer: '◆', options: ['◆', '◇', '○'], image: null },
      { id: 9, type: 'pattern', question: 'Continue: ◀▶◀▶?', answer: '◀', options: ['◀', '▶', '◆'], image: null },
      { id: 10, type: 'pattern', question: 'Qual elemento vem depois? ★☆★☆?', answer: '★', options: ['★', '☆', '●'], image: null },
      { id: 11, type: 'pattern', question: 'Complete: ⭕⭕❌⭕❌?', answer: '⭕', options: ['⭕', '❌', '➕'], image: null },
      { id: 12, type: 'pattern', question: 'Padrão: 🔺🔷🔺🔷?', answer: '🔺', options: ['🔺', '🔷', '🔶'], image: null },
      { id: 13, type: 'pattern', question: 'Sequência: ♦️♠️♦️♠️?', answer: '♦️', options: ['♦️', '♠️', '♥️'], image: null },
      { id: 14, type: 'pattern', question: 'Continue: 🟧🟨🟧🟨?', answer: '🟧', options: ['🟧', '🟨', '🟥'], image: null },
      { id: 15, type: 'pattern', question: 'Qual forma completa? ◼️◻️◼️◻️?', answer: '◼️', options: ['◼️', '◻️', '◽'], image: null },
      { id: 16, type: 'pattern', question: 'Padrão: ❎✔️❎✔️?', answer: '❎', options: ['❎', '✔️', '❌'], image: null },
      { id: 17, type: 'pattern', question: 'Sequência: 🔷💠🔷💠?', answer: '🔷', options: ['🔷', '💠', '🔶'], image: null },
      { id: 18, type: 'pattern', question: 'Continue: ♠️♣️♠️♣️?', answer: '♠️', options: ['♠️', '♣️', '♥️'], image: null },
      { id: 19, type: 'pattern', question: 'Qual elemento falta? ⬜⬛⬜⬛?', answer: '⬜', options: ['⬜', '⬛', '⚫'], image: null },
      { id: 20, type: 'pattern', question: 'Padrão: ➰➰⟲➰⟲?', answer: '➰', options: ['➰', '⟲', '➿'], image: null },
      { id: 21, type: 'pattern', question: 'Sequência: 🔶🔶🔴🔶🔶?', answer: '🔶', options: ['🔶', '🔴', '🟠'], image: null },
      { id: 22, type: 'pattern', question: 'Complete: ①①②①①?', answer: '①', options: ['①', '②', '③'], image: null },
      { id: 23, type: 'pattern', question: 'Padrão: ▫️▪️▫️▪️?', answer: '▫️', options: ['▫️', '▪️', '▬'], image: null },
      { id: 24, type: 'pattern', question: 'Continue: 🟣💜🟣💜?', answer: '🟣', options: ['🟣', '💜', '🩷'], image: null },
      { id: 25, type: 'pattern', question: 'Qual forma vem depois? ◰◳◰◳?', answer: '◰', options: ['◰', '◳', '◱'], image: null },
      { id: 26, type: 'pattern', question: 'Sequência: 〰️〰️〰️〰️?', answer: '〰️', options: ['〰️', '〰️', '➖'], image: null },
      { id: 27, type: 'pattern', question: 'Complete: 🔴🔴⚫🔴🔴?', answer: '🔴', options: ['🔴', '⚫', '⚪'], image: null },
      { id: 28, type: 'pattern', question: 'Padrão: ⭕🔴⭕🔴?', answer: '⭕', options: ['⭕', '🔴', '🔵'], image: null },
      { id: 29, type: 'pattern', question: 'Continue: 🔺🔻🔺🔻?', answer: '🔺', options: ['🔺', '🔻', '🔼'], image: null },
      { id: 30, type: 'pattern', question: 'Qual elemento completa? ⬓⬔⬓⬔?', answer: '⬓', options: ['⬓', '⬔', '⬕'], image: null }
    ],
    animals: [
      { id: 1, type: 'odd-one', question: 'Qual animal é diferente?', items: ['🐶', '🐱', '🦁', '🐟'], answer: '🐟', options: ['🐶', '🐟', '🐱'], image: null },
      { id: 2, type: 'odd-one', question: 'Qual não é animal aquático?', items: ['🐬', '🦈', '🦅', '🐙'], answer: '🦅', options: ['🦅', '🐬', '🐙'], image: null },
      { id: 3, type: 'odd-one', question: 'Qual é mamífero?', items: ['🐟', '🐦', '🐶', '🦎'], answer: '🐶', options: ['🐶', '🐟', '🐦'], image: null },
      { id: 4, type: 'odd-one', question: 'Qual não é ave?', items: ['🦅', '🦆', '🐱', '🦉'], answer: '🐱', options: ['🐱', '🦅', '🦆'], image: null },
      { id: 5, type: 'odd-one', question: 'Qual é insecto?', items: ['🐝', '🦋', '🐶', '🐞'], answer: '🐞', options: ['🐞', '🐝', '🦋'], image: null },
      { id: 6, type: 'odd-one', question: 'Qual não é réptil?', items: ['🦎', '🐍', '🐢', '🐶'], answer: '🐶', options: ['🐶', '🦎', '🐍'], image: null },
      { id: 7, type: 'odd-one', question: 'Qual é animal de fazenda?', items: ['🐄', '🐅', '🦁', '🐆'], answer: '🐄', options: ['🐄', '🐅', '🦁'], image: null },
      { id: 8, type: 'odd-one', question: 'Qual é um marsupial?', items: ['🐨', '🦁', '🐯', '🐲'], answer: '🐨', options: ['🐨', '🦁', '🐯'], image: null },
      { id: 9, type: 'odd-one', question: 'Qual não é felino?', items: ['🐱', '🐯', '🐶', '🦁'], answer: '🐶', options: ['🐶', '🐱', '🦁'], image: null },
      { id: 10, type: 'odd-one', question: 'Qual é um roedor?', items: ['🐭', '🐰', '🐸', '🐢'], answer: '🐭', options: ['🐭', '🐰', '🐸'], image: null },
      { id: 11, type: 'odd-one', question: 'Qual não é primate?', items: ['🐒', '🦍', '🐼', '🦧'], answer: '🐼', options: ['🐼', '🐒', '🦍'], image: null },
      { id: 12, type: 'odd-one', question: 'Qual é ave de rapina?', items: ['🦅', '🦉', '🐤', '🦆'], answer: '🦅', options: ['🦅', '🦉', '🦆'], image: null },
      { id: 13, type: 'odd-one', question: 'Qual não é Canídeo?', items: ['🐺', '🐶', '🦊', '🐸'], answer: '🐸', options: ['🐸', '🐺', '🐶'], image: null },
      { id: 14, type: 'odd-one', question: 'Qual é um animal noturno?', items: ['🦉', '🦅', '🐔', '🦆'], answer: '🦉', options: ['🦉', '🦅', '🐔'], image: null },
      { id: 15, type: 'odd-one', question: 'Qual não é insecto?', items: ['🐝', '🦋', '🐌', '🐟'], answer: '🐟', options: ['🐟', '🐝', '🦋'], image: null },
      { id: 16, type: 'odd-one', question: 'Qual é um crustáceo?', items: ['🦀', '🦐', '🦑', '🐠'], answer: '🦀', options: ['🦀', '🦐', '🦑'], image: null },
      { id: 17, type: 'odd-one', question: 'Qual é um réptil?', items: ['🐍', '🦎', '🐟', '🐬'], answer: '🐍', options: ['🐍', '🦎', '🐟'], image: null },
      { id: 18, type: 'odd-one', question: 'Qual não é selvagem?', items: ['🦁', '🐯', '🐶', '🐆'], answer: '🐶', options: ['🐶', '🦁', '🐯'], image: null },
      { id: 19, type: 'odd-one', question: 'Qual é um animal de estimação?', items: ['🐢', '🐊', '🦎', '🦕'], answer: '🐢', options: ['🐢', '🐊', '🦎'], image: null },
      { id: 20, type: 'odd-one', question: 'Qual é um batráquio?', items: ['🐸', '🐢', '🐊', '🦎'], answer: '🐸', options: ['🐸', '🐢', '🐊'], image: null },
      { id: 21, type: 'odd-one', question: 'Qual não é artiodáctilo?', items: ['🦌', '🐷', '🐼', '🦒'], answer: '🐼', options: ['🐼', '🦌', '🐷'], image: null },
      { id: 22, type: 'odd-one', question: 'Qual é um proboscídeo?', items: ['🐘', '🦏', '🦛', '🐃'], answer: '🐘', options: ['🐘', '🦏', '🦛'], image: null },
      { id: 23, type: 'odd-one', question: 'Qual não é carnívoro?', items: ['🦁', '🐯', '🐻', '🐰'], answer: '🐰', options: ['🐰', '🦁', '🐯'], image: null },
      { id: 24, type: 'odd-one', question: 'Qual é uma ave doméstica?', items: ['🐔', '🦅', '🦉', '🦅'], answer: '🐔', options: ['🐔', '🦅', '🦉'], image: null },
      { id: 25, type: 'odd-one', question: 'Qual é um molusco?', items: ['🦑', '🐙', '🦀', '🐡'], answer: '🐙', options: ['🐙', '🦑', '🦀'], image: null },
      { id: 26, type: 'odd-one', question: 'Qual não é himenóptero?', items: ['🐝', '🐜', '🦋', '🦗'], answer: '🦋', options: ['🦋', '🐝', '🐜'], image: null },
      { id: 27, type: 'odd-one', question: 'Qual é um accipitridae?', items: ['🦅', '🦉', '🦜', '🦩'], answer: '🦅', options: ['🦅', '🦉', '🦜'], image: null },
      { id: 28, type: 'odd-one', question: 'Qual é um equídeo?', items: ['🦓', '🦄', '🦌', '🦒'], answer: '🦓', options: ['🦓', '🦄', '🦌'], image: null },
      { id: 29, type: 'odd-one', question: 'Qual não é cetáceo?', items: ['🐋', '🐬', '🐳', '🐊'], answer: '🐊', options: ['🐊', '🐋', '🐬'], image: null },
      { id: 30, type: 'odd-one', question: 'Qual é um mustelídeo?', items: ['🦦', '🦡', '🦊', '🐻'], answer: '🦦', options: ['🦦', '🦡', '🦊'], image: null }
    ],
    objects: [
      { id: 1, type: 'odd-one', question: 'Qual não é um veículo?', items: ['🚗', '🚲', '⚽', '✈️'], answer: '⚽', options: ['🚗', '⚽', '✈️'], image: null },
      { id: 2, type: 'odd-one', question: 'Qual não é eletrodomésticos?', items: ['📺', '🧊', '📚', '🧹'], answer: '📚', options: ['📚', '📺', '🧊'], image: null },
      { id: 3, type: 'odd-one', question: 'Qual não é planeta?', items: ['🌍', '🌙', '🪐', '⭐'], answer: '⭐', options: ['⭐', '🌍', '🪐'], image: null },
      { id: 4, type: 'odd-one', question: 'Qual não é instrumento musical?', items: ['🎸', '🎺', '🎱', '🎹'], answer: '🎱', options: ['🎱', '🎸', '🎹'], image: null },
      { id: 5, type: 'odd-one', question: 'Qual não é cor primária?', items: ['🔴', '🔵', '🟢', '🟡'], answer: '🟡', options: ['🟡', '🔴', '🔵'], image: null },
      { id: 6, type: 'odd-one', question: 'Qual é um meio de transporte?', items: ['🚇', '🎒', '🖊️', '📱'], answer: '🚇', options: ['🚇', '🎒', '🖊️'], image: null },
      { id: 7, type: 'odd-one', question: 'Qual não é uma ferramenta?', items: ['🔨', '🔧', '🪣', '📺'], answer: '📺', options: ['📺', '🔨', '🔧'], image: null },
      { id: 8, type: 'odd-one', question: 'Qual é um objeto de escritório?', items: ['✏️', '🍎', '⚽', '🎁'], answer: '✏️', options: ['✏️', '🍎', '⚽'], image: null },
      { id: 9, type: 'odd-one', question: 'Qual é um equipamento esportivo?', items: ['⚽', '🎸', '📷', '🖼️'], answer: '⚽', options: ['⚽', '🎸', '📷'], image: null },
      { id: 10, type: 'odd-one', question: 'Qual não é uma peça de roupa?', items: ['👕', '👖', '👟', '📚'], answer: '📚', options: ['📚', '👕', '👖'], image: null },
      { id: 11, type: 'odd-one', question: 'Qual é um móvel?', items: ['🪑', '📺', '🧸', '🎈'], answer: '🪑', options: ['🪑', '📺', '🧸'], image: null },
      { id: 12, type: 'odd-one', question: 'Qual é um objeto de cozinha?', items: ['🍳', '🔪', '🛏️', '📚'], answer: '🍳', options: ['🍳', '🔪', '🛏️'], image: null },
      { id: 13, type: 'odd-one', question: 'Qual não é electronic?', items: ['💻', '📱', '🖨️', '📚'], answer: '📚', options: ['📚', '💻', '📱'], image: null },
      { id: 14, type: 'odd-one', question: 'Qual é um acessório?', items: ['👓', '🧤', '🎒', '📱'], answer: '👓', options: ['👓', '🧤', '🎒'], image: null },
      { id: 15, type: 'odd-one', question: 'Qual é um objeto de higiene?', items: ['🪥', '🧼', '📚', '🧻'], answer: '🪥', options: ['🪥', '🧼', '📚'], image: null },
      { id: 16, type: 'odd-one', question: 'Qual não é uma joia?', items: ['💍', '💎', '⌚', '🥡'], answer: '🥡', options: ['🥡', '💍', '💎'], image: null },
      { id: 17, type: 'odd-one', question: 'Qual é um instrumento de escrita?', items: ['✏️', '🎸', '📷', '💡'], answer: '✏️', options: ['✏️', '🎸', '📷'], image: null },
      { id: 18, type: 'odd-one', question: 'Qual é um objeto de decoração?', items: ['🖼️', '🛋️', '📚', '🍳'], answer: '🖼️', options: ['🖼️', '🛋️', '📚'], image: null },
      { id: 19, type: 'odd-one', question: 'Qual não é um esporte?', items: ['⚽', '🏀', '🎸', '🎾'], answer: '🎸', options: ['🎸', '⚽', '🏀'], image: null },
      { id: 20, type: 'odd-one', question: 'Qual é um utensílio de mesa?', items: ['🍴', '🔪', '🕯️', '🎁'], answer: '🍴', options: ['🍴', '🔪', '🕯️'], image: null },
      { id: 21, type: 'odd-one', question: 'Qual é um objeto de beleza?', items: ['💄', '🪥', '📱', '🎒'], answer: '💄', options: ['💄', '🪥', '📱'], image: null },
      { id: 22, type: 'odd-one', question: 'Qual não é um veículo espacial?', items: ['🚀', '🛸', '✈️', '🌑'], answer: '✈️', options: ['✈️', '🚀', '🛸'], image: null },
      { id: 23, type: 'odd-one', question: 'Qual é um equipamento de segurança?', items: ['⛑️', '🎸', '📷', '🎁'], answer: '⛑️', options: ['⛑️', '🎸', '📷'], image: null },
      { id: 24, type: 'odd-one', question: 'Qual é um objeto de comunicação?', items: ['📞', '📺', '🛏️', '🍳'], answer: '📞', options: ['📞', '📺', '🛏️'], image: null },
      { id: 25, type: 'odd-one', question: 'Qual não é uma fruta?', items: ['🍎', '🥕', '🍌', '🍇'], answer: '🥕', options: ['🥕', '🍎', '🍌'], image: null },
      { id: 26, type: 'odd-one', question: 'Qual é um objeto de estudo?', items: ['📚', '🎮', '🎸', '⚽'], answer: '📚', options: ['📚', '🎮', '🎸'], image: null },
      { id: 27, type: 'odd-one', question: 'Qual é uma ferramenta de construção?', items: ['🧱', '🔨', '🎒', '📱'], answer: '🧱', options: ['🧱', '🔨', '🎒'], image: null },
      { id: 28, type: 'odd-one', question: 'Qual é um instrumento científico?', items: ['🔬', '🎸', '⚽', '🎁'], answer: '🔬', options: ['🔬', '🎸', '⚽'], image: null },
      { id: 29, type: 'odd-one', question: 'Qual não é uma cor?', items: ['🔴', '🔵', '📐', '🟢'], answer: '📐', options: ['📐', '🔴', '🔵'], image: null },
      { id: 30, type: 'odd-one', question: 'Qual é um objeto de armazenamento?', items: ['📦', '🗑️', '🛏️', '🎨'], answer: '📦', options: ['📦', '🗑️', '🛏️'], image: null }
    ]
  },
  trueFalse: {
    science: [
      { id: 1, type: 'true-false', question: 'O sol é uma estrela.', answer: true, options: [true, false] },
      { id: 2, type: 'true-false', question: 'A água ferve a 100°C.', answer: true, options: [true, false] },
      { id: 3, type: 'true-false', question: 'O triângulo tem 4 lados.', answer: false, options: [true, false] },
      { id: 4, type: 'true-false', question: 'As baleias são peixes.', answer: false, options: [true, false] },
      { id: 5, type: 'true-false', question: 'A Terra é redonda.', answer: true, options: [true, false] },
      { id: 6, type: 'true-false', question: 'A lua reflete a luz do sol.', answer: true, options: [true, false] },
      { id: 7, type: 'true-false', question: 'Os peixes respiram com pulmões.', answer: false, options: [true, false] },
      { id: 8, type: 'true-false', question: 'O cérebro controla o corpo.', answer: true, options: [true, false] },
      { id: 9, type: 'true-false', question: 'As plantas fazem fotossíntese.', answer: true, options: [true, false] },
      { id: 10, type: 'true-false', question: 'O metal flutua na água.', answer: false, options: [true, false] },
      { id: 11, type: 'true-false', question: 'O gelo é água solidificada.', answer: true, options: [true, false] },
      { id: 12, type: 'true-false', question: 'O som viaja mais rápido que a luz.', answer: false, options: [true, false] },
      { id: 13, type: 'true-false', question: 'As estrelas são sóis distantes.', answer: true, options: [true, false] },
      { id: 14, type: 'true-false', question: 'O oxigênio é um gás.', answer: true, options: [true, false] },
      { id: 15, type: 'true-false', question: 'Os dinossauros existem hoje.', answer: false, options: [true, false] },
      { id: 16, type: 'true-false', question: 'O magnetismo atrai certos metais.', answer: true, options: [true, false] },
      { id: 17, type: 'true-false', question: 'O arco-íris tem 7 cores.', answer: true, options: [true, false] },
      { id: 18, type: 'true-false', question: 'As girafas têm 2 pescoço.', answer: false, options: [true, false] },
      { id: 19, type: 'true-false', question: 'O vento é ar em movimento.', answer: true, options: [true, false] },
      { id: 20, type: 'true-false', question: 'O fogo precisa de oxigênio.', answer: true, options: [true, false] },
      { id: 21, type: 'true-false', question: 'As nuvens são vapor de água.', answer: true, options: [true, false] },
      { id: 22, type: 'true-false', question: 'O corpo humano tem 5 sentidos.', answer: false, options: [true, false] },
      { id: 23, type: 'true-false', question: 'A eletricidade flui pelos fios.', answer: true, options: [true, false] },
      { id: 24, type: 'true-false', question: 'Os pólens causam alergias.', answer: true, options: [true, false] },
      { id: 25, type: 'true-false', question: 'O sangue é vermelho em todos.', answer: true, options: [true, false] },
      { id: 26, type: 'true-false', question: 'As ondas do mar são água.', answer: true, options: [true, false] },
      { id: 27, type: 'true-false', question: 'O espaço tem ar.', answer: false, options: [true, false] },
      { id: 28, type: 'true-false', question: 'As leis de Newton explicam movimento.', answer: true, options: [true, false] },
      { id: 29, type: 'true-false', question: 'Os vulcões jorram lava.', answer: true, options: [true, false] },
      { id: 30, type: 'true-false', question: 'A eletricidade estática atrai.', answer: true, options: [true, false] }
    ],
    math: [
      { id: 1, type: 'true-false', question: 'Dez menos três é igual a oito.', answer: false, options: [true, false] },
      { id: 2, type: 'true-false', question: 'O cuadrado tem 4 lados iguais.', answer: true, options: [true, false] },
      { id: 3, type: 'true-false', question: '2 + 2 = 5', answer: false, options: [true, false] },
      { id: 4, type: 'true-false', question: '5 × 5 = 25', answer: true, options: [true, false] },
      { id: 5, type: 'true-false', question: '10 ÷ 2 = 4', answer: false, options: [true, false] },
      { id: 6, type: 'true-false', question: '4 × 4 = 16', answer: true, options: [true, false] },
      { id: 7, type: 'true-false', question: '8 + 8 = 15', answer: false, options: [true, false] },
      { id: 8, type: 'true-false', question: '100 - 50 = 50', answer: true, options: [true, false] },
      { id: 9, type: 'true-false', question: '3 × 7 = 20', answer: false, options: [true, false] },
      { id: 10, type: 'true-false', question: 'Oito dividido por dois é quatro.', answer: true, options: [true, false] },
      { id: 11, type: 'true-false', question: '15 + 15 = 30', answer: true, options: [true, false] },
      { id: 12, type: 'true-false', question: '6 × 6 = 35', answer: false, options: [true, false] },
      { id: 13, type: 'true-false', question: '20 - 12 = 8', answer: true, options: [true, false] },
      { id: 14, type: 'true-false', question: '9 × 9 = 81', answer: true, options: [true, false] },
      { id: 15, type: 'true-false', question: '50 ÷ 5 = 8', answer: false, options: [true, false] },
      { id: 16, type: 'true-false', question: '11 + 14 = 25', answer: true, options: [true, false] },
      { id: 17, type: 'true-false', question: '7 × 8 = 54', answer: false, options: [true, false] },
      { id: 18, type: 'true-false', question: '18 - 9 = 9', answer: true, options: [true, false] },
      { id: 19, type: 'true-false', question: '12 × 12 = 144', answer: true, options: [true, false] },
      { id: 20, type: 'true-false', question: '100 ÷ 4 = 20', answer: true, options: [true, false] },
      { id: 21, type: 'true-false', question: '25 + 25 = 50', answer: true, options: [true, false] },
      { id: 22, type: 'true-false', question: '5 × 5 = 24', answer: false, options: [true, false] },
      { id: 23, type: 'true-false', question: '30 - 15 = 15', answer: true, options: [true, false] },
      { id: 24, type: 'true-false', question: '11 × 3 = 33', answer: true, options: [true, false] },
      { id: 25, type: 'true-false', question: '45 ÷ 9 = 4', answer: false, options: [true, false] },
      { id: 26, type: 'true-false', question: '14 + 16 = 30', answer: true, options: [true, false] },
      { id: 27, type: 'true-false', question: '6 × 7 = 42', answer: true, options: [true, false] },
      { id: 28, type: 'true-false', question: '40 - 18 = 24', answer: true, options: [true, false] },
      { id: 29, type: 'true-false', question: '8 × 8 = 64', answer: true, options: [true, false] },
      { id: 30, type: 'true-false', question: '80 ÷ 10 = 7', answer: false, options: [true, false] }
    ],
    geography: [
      { id: 1, type: 'true-false', question: 'O Brasil é um país da América do Sul.', answer: true, options: [true, false] },
      { id: 2, type: 'true-false', question: 'O Brasil é um continente.', answer: false, options: [true, false] },
      { id: 3, type: 'true-false', question: 'A água cobrem mais da Terra.', answer: true, options: [true, false] },
      { id: 4, type: 'true-false', question: 'O Brasil faz fronteira com a Argentina.', answer: true, options: [true, false] },
      { id: 5, type: 'true-false', question: 'O Rio de Janeiro é a capital do Brasil.', answer: false, options: [true, false] },
      { id: 6, type: 'true-false', question: 'A América do Sul é um continente.', answer: true, options: [true, false] },
      { id: 7, type: 'true-false', question: 'O oceano Atlântico banha o Brasil.', answer: true, options: [true, false] },
      { id: 8, type: 'true-false', question: 'São Paulo é a capital do Brasil.', answer: false, options: [true, false] },
      { id: 9, type: 'true-false', question: 'O Brasil é o maior país da América Latina.', answer: true, options: [true, false] },
      { id: 10, type: 'true-false', question: 'A Amazônia está no Brasil.', answer: true, options: [true, false] },
      { id: 11, type: 'true-false', question: 'O Brasil faz fronteira com o Chile.', answer: false, options: [true, false] },
      { id: 12, type: 'true-false', question: 'O rio Amazonas é o maior rio do mundo.', answer: true, options: [true, false] },
      { id: 13, type: 'true-false', question: 'A Argentina está na América do Norte.', answer: false, options: [true, false] },
      { id: 14, type: 'true-false', question: 'O Machu Picchu está no Peru.', answer: true, options: [true, false] },
      { id: 15, type: 'true-false', question: 'O México é um país da América Central.', answer: true, options: [true, false] },
      { id: 16, type: 'true-false', question: 'A Oceania é um continente.', answer: true, options: [true, false] },
      { id: 17, type: 'true-false', question: 'OEgito fica na África.', answer: true, options: [true, false] },
      { id: 18, type: 'true-false', question: 'A Europa é o menor continente.', answer: false, options: [true, false] },
      { id: 19, type: 'true-false', question: 'A Austrália é um país e um continente.', answer: true, options: [true, false] },
      { id: 20, type: 'true-false', question: 'O Japão fica na América.', answer: false, options: [true, false] },
      { id: 21, type: 'true-false', question: 'A África é o segundo maior continente.', answer: true, options: [true, false] },
      { id: 22, type: 'true-false', question: 'O Canadá é maior que os Estados Unidos.', answer: false, options: [true, false] },
      { id: 23, type: 'true-false', question: 'A China é o país mais populoso.', answer: true, options: [true, false] },
      { id: 24, type: 'true-false', question: 'A Russia é o maior país em território.', answer: true, options: [true, false] },
      { id: 25, type: 'true-false', question: 'A Índia está na Europa.', answer: false, options: [true, false] },
      { id: 26, type: 'true-false', question: 'O Caribe é um região de ilhas.', answer: true, options: [true, false] },
      { id: 27, type: 'true-false', question: 'A Antártida é o continente mais frio.', answer: true, options: [true, false] },
      { id: 28, type: 'true-false', question: 'A Groenlândia faz parte da Europa.', answer: false, options: [true, false] },
      { id: 29, type: 'true-false', question: 'O Saara é o maior deserto do mundo.', answer: true, options: [true, false] },
      { id: 30, type: 'true-false', question: 'A Nova Zelândia é um país insular.', answer: true, options: [true, false] }
    ]
  },
  progressions: {
    addition: [
      { id: 1, type: 'number-sequence', question: 'Complete a sequência somando 3:', items: ['5', '8', '11', '14', '?'], answer: '17', options: ['16', '17', '18'] },
      { id: 2, type: 'number-sequence', question: 'Some 5: 10, 15, 20, ?', answer: '25', options: ['22', '25', '30'] },
      { id: 3, type: 'number-sequence', question: 'Some 10: 5, 15, 25, ?', answer: '35', options: ['30', '35', '40'] },
      { id: 4, type: 'number-sequence', question: 'Some 4: 7, 11, 15, ?', answer: '19', options: ['17', '19', '21'] },
      { id: 5, type: 'number-sequence', question: 'Some 2: 1, 3, 5, ?', answer: '7', options: ['6', '7', '8'] },
      { id: 6, type: 'number-sequence', question: 'Some 6: 2, 8, 14, ?', answer: '20', options: ['18', '20', '22'] },
      { id: 7, type: 'number-sequence', question: 'Some 7: 3, 10, 17, ?', answer: '24', options: ['22', '24', '26'] },
      { id: 8, type: 'number-sequence', question: 'Some 8: 4, 12, 20, ?', answer: '28', options: ['26', '28', '30'] },
      { id: 9, type: 'number-sequence', question: 'Some 9: 1, 10, 19, ?', answer: '28', options: ['26', '28', '30'] },
      { id: 10, type: 'number-sequence', question: 'Some 3: 12, 15, 18, ?', answer: '21', options: ['19', '21', '23'] },
      { id: 11, type: 'number-sequence', question: 'Some 5: 0, 5, 10, ?', answer: '15', options: ['13', '15', '17'] },
      { id: 12, type: 'number-sequence', question: 'Some 11: 5, 16, 27, ?', answer: '38', options: ['36', '38', '40'] },
      { id: 13, type: 'number-sequence', question: 'Some 15: 10, 25, 40, ?', answer: '55', options: ['50', '55', '60'] },
      { id: 14, type: 'number-sequence', question: 'Some 20: 5, 25, 45, ?', answer: '65', options: ['60', '65', '70'] },
      { id: 15, type: 'number-sequence', question: 'Some 25: 0, 25, 50, ?', answer: '75', options: ['70', '75', '80'] },
      { id: 16, type: 'number-sequence', question: 'Some 50: 10, 60, 110, ?', answer: '160', options: ['150', '160', '170'] },
      { id: 17, type: 'number-sequence', question: 'Some 100: 50, 150, 250, ?', answer: '350', options: ['300', '350', '400'] },
      { id: 18, type: 'number-sequence', question: 'Some 13: 7, 20, 33, ?', answer: '46', options: ['44', '46', '48'] },
      { id: 19, type: 'number-sequence', question: 'Some 4: 20, 24, 28, ?', answer: '32', options: ['30', '32', '34'] },
      { id: 20, type: 'number-sequence', question: 'Some 6: 15, 21, 27, ?', answer: '33', options: ['31', '33', '35'] },
      { id: 21, type: 'number-sequence', question: 'Some 8: 30, 38, 46, ?', answer: '54', options: ['52', '54', '56'] },
      { id: 22, type: 'number-sequence', question: 'Some 9: 40, 49, 58, ?', answer: '67', options: ['65', '67', '69'] },
      { id: 23, type: 'number-sequence', question: 'Some 12: 8, 20, 32, ?', answer: '44', options: ['42', '44', '46'] },
      { id: 24, type: 'number-sequence', question: 'Some 14: 6, 20, 34, ?', answer: '48', options: ['46', '48', '50'] },
      { id: 25, type: 'number-sequence', question: 'Some 16: 4, 20, 36, ?', answer: '52', options: ['50', '52', '54'] },
      { id: 26, type: 'number-sequence', question: 'Some 18: 2, 20, 38, ?', answer: '56', options: ['54', '56', '58'] },
      { id: 27, type: 'number-sequence', question: 'Some 21: 9, 30, 51, ?', answer: '72', options: ['70', '72', '74'] },
      { id: 28, type: 'number-sequence', question: 'Some 22: 11, 33, 55, ?', answer: '77', options: ['75', '77', '79'] },
      { id: 29, type: 'number-sequence', question: 'Some 30: 20, 50, 80, ?', answer: '110', options: ['100', '110', '120'] },
      { id: 30, type: 'number-sequence', question: 'Some 35: 15, 50, 85, ?', answer: '120', options: ['115', '120', '125'] }
    ],
    subtraction: [
      { id: 1, type: 'number-sequence', question: 'Continue a sequência subtraindo 2:', items: ['20', '18', '16', '14', '?'], answer: '12', options: ['10', '12', '13'] },
      { id: 2, type: 'number-sequence', question: 'Subtraia 3: 30, 27, 24, ?', answer: '21', options: ['18', '21', '23'] },
      { id: 3, type: 'number-sequence', question: 'Menos 5: 50, 45, 40, ?', answer: '35', options: ['30', '35', '40'] },
      { id: 4, type: 'number-sequence', question: 'Subtraia 10: 100, 90, 80, ?', answer: '70', options: ['60', '70', '80'] },
      { id: 5, type: 'number-sequence', question: 'Menos 4: 24, 20, 16, ?', answer: '12', options: ['10', '12', '14'] },
      { id: 6, type: 'number-sequence', question: 'Subtraia 6: 36, 30, 24, ?', answer: '18', options: ['16', '18', '20'] },
      { id: 7, type: 'number-sequence', question: 'Menos 7: 49, 42, 35, ?', answer: '28', options: ['26', '28', '30'] },
      { id: 8, type: 'number-sequence', question: 'Subtraia 8: 64, 56, 48, ?', answer: '40', options: ['38', '40', '42'] },
      { id: 9, type: 'number-sequence', question: 'Menos 9: 81, 72, 63, ?', answer: '54', options: ['52', '54', '56'] },
      { id: 10, type: 'number-sequence', question: 'Subtraia 15: 90, 75, 60, ?', answer: '45', options: ['40', '45', '50'] },
      { id: 11, type: 'number-sequence', question: 'Menos 20: 80, 60, 40, ?', answer: '20', options: ['15', '20', '25'] },
      { id: 12, type: 'number-sequence', question: 'Subtraia 25: 100, 75, 50, ?', answer: '25', options: ['20', '25', '30'] },
      { id: 13, type: 'number-sequence', question: 'Menos 11: 44, 33, 22, ?', answer: '11', options: ['8', '11', '14'] },
      { id: 14, type: 'number-sequence', question: 'Subtraia 13: 52, 39, 26, ?', answer: '13', options: ['10', '13', '16'] },
      { id: 15, type: 'number-sequence', question: 'Menos 14: 56, 42, 28, ?', answer: '14', options: ['11', '14', '17'] },
      { id: 16, type: 'number-sequence', question: 'Subtraia 16: 64, 48, 32, ?', answer: '16', options: ['12', '16', '20'] },
      { id: 17, type: 'number-sequence', question: 'Menos 17: 68, 51, 34, ?', answer: '17', options: ['14', '17', '20'] },
      { id: 18, type: 'number-sequence', question: 'Subtraia 18: 72, 54, 36, ?', answer: '18', options: ['15', '18', '21'] },
      { id: 19, type: 'number-sequence', question: 'Menos 19: 76, 57, 38, ?', answer: '19', options: ['16', '19', '22'] },
      { id: 20, type: 'number-sequence', question: 'Subtraia 21: 84, 63, 42, ?', answer: '21', options: ['18', '21', '24'] },
      { id: 21, type: 'number-sequence', question: 'Menos 22: 88, 66, 44, ?', answer: '22', options: ['19', '22', '25'] },
      { id: 22, type: 'number-sequence', question: 'Subtraia 23: 92, 69, 46, ?', answer: '23', options: ['20', '23', '26'] },
      { id: 23, type: 'number-sequence', question: 'Menos 24: 96, 72, 48, ?', answer: '24', options: ['21', '24', '27'] },
      { id: 24, type: 'number-sequence', question: 'Subtraia 30: 120, 90, 60, ?', answer: '30', options: ['25', '30', '35'] },
      { id: 25, type: 'number-sequence', question: 'Menos 40: 160, 120, 80, ?', answer: '40', options: ['35', '40', '45'] },
      { id: 26, type: 'number-sequence', question: 'Subtraia 50: 200, 150, 100, ?', answer: '50', options: ['40', '50', '60'] },
      { id: 27, type: 'number-sequence', question: 'Menos 3: 27, 24, 21, ?', answer: '18', options: ['16', '18', '20'] },
      { id: 28, type: 'number-sequence', question: 'Subtraia 12: 48, 36, 24, ?', answer: '12', options: ['9', '12', '15'] },
      { id: 29, type: 'number-sequence', question: 'Menos 5: 45, 40, 35, ?', answer: '30', options: ['28', '30', '32'] },
      { id: 30, type: 'number-sequence', question: 'Subtraia 8: 72, 64, 56, ?', answer: '48', options: ['46', '48', '50'] }
    ],
    multiplication: [
      { id: 1, type: 'number-sequence', question: 'Qual o próximo número (multiplicando por 2):', items: ['3', '6', '12', '24', '?'], answer: '48', options: ['36', '48', '50'] },
      { id: 2, type: 'number-sequence', question: 'Multiplique por 3: 1, 3, 9, ?', answer: '27', options: ['18', '27', '36'] },
      { id: 3, type: 'number-sequence', question: '×2: 5, 10, 20, ?', answer: '40', options: ['30', '40', '50'] },
      { id: 4, type: 'number-sequence', question: 'Multiplique por 2: 2, 4, 8, ?', answer: '16', options: ['12', '16', '18'] },
      { id: 5, type: 'number-sequence', question: '×3: 2, 6, 18, ?', answer: '54', options: ['36', '54', '72'] },
      { id: 6, type: 'number-sequence', question: '×4: 3, 12, 48, ?', answer: '192', options: ['180', '192', '200'] },
      { id: 7, type: 'number-sequence', question: '×5: 2, 10, 50, ?', answer: '250', options: ['200', '250', '300'] },
      { id: 8, type: 'number-sequence', question: '×2: 7, 14, 28, ?', answer: '56', options: ['50', '56', '60'] },
      { id: 9, type: 'number-sequence', question: '×3: 4, 12, 36, ?', answer: '108', options: ['100', '108', '120'] },
      { id: 10, type: 'number-sequence', question: '×2: 9, 18, 36, ?', answer: '72', options: ['68', '72', '80'] },
      { id: 11, type: 'number-sequence', question: '×3: 5, 15, 45, ?', answer: '135', options: ['120', '135', '150'] },
      { id: 12, type: 'number-sequence', question: '×4: 2, 8, 32, ?', answer: '128', options: ['100', '128', '140'] },
      { id: 13, type: 'number-sequence', question: '×5: 3, 15, 75, ?', answer: '375', options: ['350', '375', '400'] },
      { id: 14, type: 'number-sequence', question: '×6: 2, 12, 72, ?', answer: '432', options: ['400', '432', '460'] },
      { id: 15, type: 'number-sequence', question: '×2: 10, 20, 40, ?', answer: '80', options: ['70', '80', '90'] },
      { id: 16, type: 'number-sequence', question: '×7: 1, 7, 49, ?', answer: '343', options: ['320', '343', '360'] },
      { id: 17, type: 'number-sequence', question: '×8: 1, 8, 64, ?', answer: '512', options: ['500', '512', '540'] },
      { id: 18, type: 'number-sequence', question: '×9: 1, 9, 81, ?', answer: '729', options: ['700', '729', '750'] },
      { id: 19, type: 'number-sequence', question: '×10: 1, 10, 100, ?', answer: '1000', options: ['900', '1000', '1100'] },
      { id: 20, type: 'number-sequence', question: '×3: 6, 18, 54, ?', answer: '162', options: ['150', '162', '180'] },
      { id: 21, type: 'number-sequence', question: '×4: 5, 20, 80, ?', answer: '320', options: ['300', '320', '340'] },
      { id: 22, type: 'number-sequence', question: '×5: 4, 20, 100, ?', answer: '500', options: ['480', '500', '520'] },
      { id: 23, type: 'number-sequence', question: '×6: 3, 18, 108, ?', answer: '648', options: ['620', '648', '660'] },
      { id: 24, type: 'number-sequence', question: '×2: 11, 22, 44, ?', answer: '88', options: ['80', '88', '96'] },
      { id: 25, type: 'number-sequence', question: '×3: 7, 21, 63, ?', answer: '189', options: ['180', '189', '200'] },
      { id: 26, type: 'number-sequence', question: '×4: 6, 24, 96, ?', answer: '384', options: ['370', '384', '400'] },
      { id: 27, type: 'number-sequence', question: '×5: 6, 30, 150, ?', answer: '750', options: ['700', '750', '800'] },
      { id: 28, type: 'number-sequence', question: '×2: 12, 24, 48, ?', answer: '96', options: ['90', '96', '100'] },
      { id: 29, type: 'number-sequence', question: '×3: 8, 24, 72, ?', answer: '216', options: ['200', '216', '230'] },
      { id: 30, type: 'number-sequence', question: '×4: 7, 28, 112, ?', answer: '448', options: ['430', '448', '460'] }
    ]
  },
  logicProblems: {
    word: [
      { id: 1, type: 'logic', question: 'Maria tem 3 maçãs. João tem o dobro de maçãs de Maria. Quantas maçãs João tem?', answer: '6', options: ['3', '5', '6'] },
      { id: 2, type: 'logic', question: 'João é mais velho que Pedro. Pedro é mais velho que Lucas. Quem é o mais novo?', answer: 'Lucas', options: ['João', 'Pedro', 'Lucas'] },
      { id: 3, type: 'logic', question: 'Ana tem 4 balas. Deu metade para Bruno. Quantas balas Ana tem agora?', answer: '2', options: ['2', '3', '4'] },
      { id: 4, type: 'logic', question: 'Se hoje é segunda-feira, que dia será depois de 3 dias?', answer: 'Quinta-feira', options: ['Quarta-feira', 'Quinta-feira', 'Sexta-feira'] },
      { id: 5, type: 'logic', question: 'João tinha 10 livros. Deu 3 para Maria. Quantos livros João tem agora?', answer: '7', options: ['5', '7', '10'] },
      { id: 6, type: 'logic', question: 'Lucas tem 5 anos. Maria tem o triplo da idade de Lucas. Qual a idade de Maria?', answer: '15', options: ['10', '15', '20'] },
      { id: 7, type: 'logic', question: 'Pedro comprou 4 cadernos. Cada caderno custa 5 reais. Quanto ele pagou?', answer: '20', options: ['15', '20', '25'] },
      { id: 8, type: 'logic', question: 'Um pacote tem 6 biscoitos. Ana comprou 3 pacotes. Quantos biscoitos ela tem?', answer: '18', options: ['15', '18', '21'] },
      { id: 9, type: 'logic', question: 'Carlos tem 9 anos. Его брат на 4 года младше. Quantos anos tem o irmão?', answer: '5', options: ['4', '5', '6'] },
      { id: 10, type: 'logic', question: 'Uma caixa tem 8 ovos. Quantos ovos há em 4 caixas?', answer: '32', options: ['28', '32', '36'] },
      { id: 11, type: 'logic', question: 'Maria comprou 7 frutas. Comeu 2. Quantas frutas restaram?', answer: '5', options: ['4', '5', '6'] },
      { id: 12, type: 'logic', question: 'João tinha 15 bolinhas. Deu metade para Pedro. Quantas bolinhas João ficou?', answer: '7', options: ['7', '8', '9'] },
      { id: 13, type: 'logic', question: 'Ana leu 10 páginas de um livro. Ainda faltam 15 páginas. Quantas páginas tem o livro?', answer: '25', options: ['20', '25', '30'] },
      { id: 14, type: 'logic', question: 'Um mágico tem 8 chapéus. Cada chapéu tem 3 borlas. Quantas borlas no total?', answer: '24', options: ['20', '24', '28'] },
      { id: 15, type: 'logic', question: 'Sofia tem 6 flores. Maria tem o dobro. Quantas flores Maria tem?', answer: '12', options: ['10', '12', '14'] },
      { id: 16, type: 'logic', question: 'Um teatro tem 5 fileiras com 8 cadeiras cada. Quantas cadeiras há no teatro?', answer: '40', options: ['35', '40', '45'] },
      { id: 17, type: 'logic', question: 'Bruno comprou 9 livros. Deu 3 para Ana. Quantos livros Bruno ainda tem?', answer: '6', options: ['5', '6', '7'] },
      { id: 18, type: 'logic', question: 'Paula tem 12 anos. Sua mãe tem o triplo. Qual a idade da mãe?', answer: '36', options: ['30', '36', '42'] },
      { id: 19, type: 'logic', question: 'Uma fazenda tem 7 galinhas. Cada galinha bota 5 ovos por semana. Quantos ovos por semana?', answer: '35', options: ['30', '35', '40'] },
      { id: 20, type: 'logic', question: 'Pedro tem 20 reais. Comprou 2 sorvetes de 4 reais cada. Quanto sobrou?', answer: '12', options: ['10', '12', '14'] },
      { id: 21, type: 'logic', question: 'Lucas tem 8 brinquedos. Deu 2 para Maria. Quantos ficaram para Lucas?', answer: '6', options: ['5', '6', '7'] },
      { id: 22, type: 'logic', question: 'Um trem tem 6 vagões. Cada vagão carrega 10 toneladas. Quantas toneladas no trem?', answer: '60', options: ['50', '60', '70'] },
      { id: 23, type: 'logic', question: 'Ana tem 11 anos. Bruno é 3 anos mais velho. Qual a idade de Bruno?', answer: '14', options: ['12', '14', '16'] },
      { id: 24, type: 'logic', question: 'Uma loja vendeu 15 camisas em um dia. No dia seguinte vendeu o dobro. Quantas no total?', answer: '45', options: ['40', '45', '50'] },
      { id: 25, type: 'logic', question: 'Carlos tem 18遥控. Deu a metade для своего друга. Сколько у него осталось?', answer: '9', options: ['7', '9', '11'] },
      { id: 26, type: 'logic', question: 'Um pomar tem 4 fileiras de árvores. Cada fileira tem 7 árvores. Quantas árvores?', answer: '28', options: ['25', '28', '30'] },
      { id: 27, type: 'logic', question: 'Julia tem 13 anos. Sua irmã tem 5 anos menos. Qual a idade da irmã?', answer: '8', options: ['6', '8', '10'] },
      { id: 28, type: 'logic', question: 'Um arquiteto construiu 9 casas. Cada casa tem 4 quartos. Quantos quartos no total?', answer: '36', options: ['30', '36', '42'] },
      { id: 29, type: 'logic', question: 'Marcos tem 25 figurinhas. Deu 7 para Felipe. Quantas figurinhas restaram?', answer: '18', options: ['16', '18', '20'] },
      { id: 30, type: 'logic', question: 'Uma orquestra tem 5 instrumentos de corda, 3 de sopro e 2 de percussão. Quantos instrumentos?', answer: '10', options: ['8', '10', '12'] }
    ],
    logic: [
      { id: 1, type: 'logic', question: 'Se todos os gatos miarem e meu pet mia, então meu pet é um gato?', answer: 'Sim', options: ['Sim', 'Não', 'Não sei'] },
      { id: 2, type: 'logic', question: 'Um fazendeiro tem 5 chickens. Cada chicken bota 2 ovos por dia. Quantos ovos por dia no total?', answer: '10', options: ['7', '10', '12'] },
      { id: 3, type: 'logic', question: 'Um trem tem 4 vagões. Cada vagão tem 6 cadeiras. Quantas cadeiras no trem?', answer: '24', options: ['20', '24', '30'] },
      { id: 4, type: 'logic', question: 'Lucas comprou 2 caixas de bombons com 8 bombons cada. Quantos bombons ele tem?', answer: '16', options: ['10', '16', '18'] },
      { id: 5, type: 'logic', question: 'Se você tem 3 camiseta e 2 calças, quantas combinações diferentes pode fazer?', answer: '6', options: ['5', '6', '8'] },
      { id: 6, type: 'logic', question: 'Se todos os pássaros voam e o pingüim não voa, então o pingüim não é pássaro?', answer: 'Não', options: ['Sim', 'Não', 'Não sei'] },
      { id: 7, type: 'logic', question: 'UmaFactory tem 6 máquinas. Cada máquina produz 9 peças por hora. Quantas peças em 2 horas?', answer: '108', options: ['90', '108', '120'] },
      { id: 8, type: 'logic', question: 'Se A é maior que B e B é maior que C, então A é maior que C?', answer: 'Sim', options: ['Sim', 'Não', 'Não sei'] },
      { id: 9, type: 'logic', question: 'Um restaurante serviu 4 mesas com 5 clientes cada. Quantos clientes foram atendidos?', answer: '20', options: ['15', '20', '25'] },
      { id: 10, type: 'logic', question: 'Se o céu está nublado e pode chover, então se não chover o céu não está nublado?', answer: 'Não', options: ['Sim', 'Não', 'Não sei'] },
      { id: 11, type: 'logic', question: 'Uma biblioteca tem 3 prateleiras. Cada prateleira tem 12 livros. Quantos livros no total?', answer: '36', options: ['30', '36', '42'] },
      { id: 12, type: 'logic', question: 'Se todas as flores têm perfume e esta rosa tem perfume, então esta rosa é uma flor?', answer: 'Sim', options: ['Sim', 'Não', 'Não sei'] },
      { id: 13, type: 'logic', question: 'Um agricultor plantou 5 linhas de árvores. Cada linha tem 8 árvores. Quantas árvores plantou?', answer: '40', options: ['35', '40', '45'] },
      { id: 14, type: 'logic', question: 'Se todo mammalian tem pelos e o golfinho não tem pelos, então o golfinho não é mamífero?', answer: 'Não', options: ['Sim', 'Não', 'Não sei'] },
      { id: 15, type: 'logic', question: 'Uma empresa tem 8 departamentos. Cada departamento tem 4 funcionários. Quantos funcionários?', answer: '32', options: ['28', '32', '36'] },
      { id: 16, type: 'logic', question: 'Se todos os meses têm 30 dias e fevereiro tem 28 dias, então fevereiro não é mês?', answer: 'Não', options: ['Sim', 'Não', 'Não sei'] },
      { id: 17, type: 'logic', question: 'Um cinema tem 7 fileiras de cadeiras. Cada fileira tem 10 cadeiras. Quantas cadeiras?', answer: '70', options: ['60', '70', '80'] },
      { id: 18, type: 'logic', question: 'Se todo triângulo tem 3 lados e este objeto tem 4 lados, então não é um triângulo?', answer: 'Sim', options: ['Sim', 'Não', 'Não sei'] },
      { id: 19, type: 'logic', question: 'Uma escola tem 9 turmas. Cada turma tem 25 alunos. Quantos alunos na escola?', answer: '225', options: ['200', '225', '250'] },
      { id: 20, type: 'logic', question: 'Se todos os dias têm 24 horas e hoje tem 24 horas, então hoje é um dia?', answer: 'Sim', options: ['Sim', 'Não', 'Não sei'] },
      { id: 21, type: 'logic', question: 'Um navio tem 4 andares. Cada andar tem 15 quartos. Quantos quartos no navio?', answer: '60', options: ['50', '60', '70'] },
      { id: 22, type: 'logic', question: 'Se todo retângulo tem 4 lados e este quadrado tem 4 lados, então é um retângulo?', answer: 'Sim', options: ['Sim', 'Não', 'Não sei'] },
      { id: 23, type: 'logic', question: 'Uma fazenda tem 6 cercados. Cada cercado tem 11 animais. Quantos animais?', answer: '66', options: ['60', '66', '72'] },
      { id: 24, type: 'logic', question: 'Se todo planeta orbita uma estrela e a lua orbita a Terra, então a lua é um planeta?', answer: 'Não', options: ['Sim', 'Não', 'Não sei'] },
      { id: 25, type: 'logic', question: 'Um hospital tem 5 alas. Cada ala tem 20 leitos. Quantos leitos no hospital?', answer: '100', options: ['90', '100', '110'] },
      { id: 26, type: 'logic', question: 'Se todo invertebrado não tem vértebras e a lesma não tem vértebras, então é invertebrado?', answer: 'Sim', options: ['Sim', 'Não', 'Não sei'] },
      { id: 27, type: 'logic', question: 'Um zoo tem 10 jaulas. Cada jaula abriga 3 animais. Quantos animais no zoo?', answer: '30', options: ['25', '30', '35'] },
      { id: 28, type: 'logic', question: 'Se todo número par é divisível por 2 e 7 não é divisível por 2, então 7 é ímpar?', answer: 'Sim', options: ['Sim', 'Não', 'Não sei'] },
      { id: 29, type: 'logic', question: 'Uma florister tem 7 vasos. Cada vaso tem 6 flores. Quantas flores no total?', answer: '42', options: ['36', '42', '48'] },
      { id: 30, type: 'logic', question: 'Se todo sólido tem volume e o ponto não tem volume, então o ponto não é um sólido?', answer: 'Sim', options: ['Sim', 'Não', 'Não sei'] }
    ]
  },
  math: {
    addition: [
      { id: 1, type: 'math', question: 'Quanto é 7 + 5?', answer: '12', options: ['10', '12', '14'] },
      { id: 2, type: 'math', question: 'Quanto é 9 + 8?', answer: '17', options: ['15', '17', '19'] },
      { id: 3, type: 'math', question: 'Quanto é 11 + 14?', answer: '25', options: ['23', '25', '27'] },
      { id: 4, type: 'math', question: 'Quanto é 6 + 9?', answer: '15', options: ['13', '15', '17'] },
      { id: 5, type: 'math', question: 'Quanto é 12 + 8?', answer: '20', options: ['18', '20', '22'] },
      { id: 6, type: 'math', question: 'Quanto é 15 + 7?', answer: '22', options: ['20', '22', '24'] },
      { id: 7, type: 'math', question: 'Quanto é 18 + 13?', answer: '31', options: ['29', '31', '33'] },
      { id: 8, type: 'math', question: 'Quanto é 23 + 17?', answer: '40', options: ['38', '40', '42'] },
      { id: 9, type: 'math', question: 'Quanto é 34 + 28?', answer: '62', options: ['60', '62', '64'] },
      { id: 10, type: 'math', question: 'Quanto é 45 + 39?', answer: '84', options: ['82', '84', '86'] },
      { id: 11, type: 'math', question: 'Quanto é 56 + 44?', answer: '100', options: ['98', '100', '102'] },
      { id: 12, type: 'math', question: 'Quanto é 67 + 25?', answer: '92', options: ['90', '92', '94'] },
      { id: 13, type: 'math', question: 'Quanto é 78 + 19?', answer: '97', options: ['95', '97', '99'] },
      { id: 14, type: 'math', question: 'Quanto é 89 + 11?', answer: '100', options: ['98', '100', '102'] },
      { id: 15, type: 'math', question: 'Quanto é 91 + 8?', answer: '99', options: ['97', '99', '101'] },
      { id: 16, type: 'math', question: 'Quanto é 14 + 16?', answer: '30', options: ['28', '30', '32'] },
      { id: 17, type: 'math', question: 'Quanto é 27 + 23?', answer: '50', options: ['48', '50', '52'] },
      { id: 18, type: 'math', question: 'Quanto é 38 + 42?', answer: '80', options: ['78', '80', '82'] },
      { id: 19, type: 'math', question: 'Quanto é 49 + 51?', answer: '100', options: ['98', '100', '102'] },
      { id: 20, type: 'math', question: 'Quanto é 55 + 35?', answer: '90', options: ['88', '90', '92'] },
      { id: 21, type: 'math', question: 'Quanto é 62 + 28?', answer: '90', options: ['88', '90', '92'] },
      { id: 22, type: 'math', question: 'Quanto é 73 + 17?', answer: '90', options: ['88', '90', '92'] },
      { id: 23, type: 'math', question: 'Quanto é 84 + 16?', answer: '100', options: ['98', '100', '102'] },
      { id: 24, type: 'math', question: 'Quanto é 95 + 5?', answer: '100', options: ['98', '100', '102'] },
      { id: 25, type: 'math', question: 'Quanto é 33 + 33?', answer: '66', options: ['64', '66', '68'] },
      { id: 26, type: 'math', question: 'Quanto é 44 + 44?', answer: '88', options: ['86', '88', '90'] },
      { id: 27, type: 'math', question: 'Quanto é 22 + 55?', answer: '77', options: ['75', '77', '79'] },
      { id: 28, type: 'math', question: 'Quanto é 66 + 34?', answer: '100', options: ['98', '100', '102'] },
      { id: 29, type: 'math', question: 'Quanto é 77 + 13?', answer: '90', options: ['88', '90', '92'] },
      { id: 30, type: 'math', question: 'Quanto é 88 + 12?', answer: '100', options: ['98', '100', '102'] }
    ],
    subtraction: [
      { id: 1, type: 'math', question: 'Quanto é 15 - 8?', answer: '7', options: ['6', '7', '8'] },
      { id: 2, type: 'math', question: 'Quanto é 25 - 12?', answer: '13', options: ['11', '13', '15'] },
      { id: 3, type: 'math', question: 'Quanto é 45 - 28?', answer: '17', options: ['15', '17', '19'] },
      { id: 4, type: 'math', question: 'Quanto é 30 - 15?', answer: '15', options: ['13', '15', '17'] },
      { id: 5, type: 'math', question: 'Quanto é 20 - 7?', answer: '13', options: ['11', '13', '15'] },
      { id: 6, type: 'math', question: 'Quanto é 42 - 19?', answer: '23', options: ['21', '23', '25'] },
      { id: 7, type: 'math', question: 'Quanto é 58 - 34?', answer: '24', options: ['22', '24', '26'] },
      { id: 8, type: 'math', question: 'Quanto é 73 - 48?', answer: '25', options: ['23', '25', '27'] },
      { id: 9, type: 'math', question: 'Quanto é 84 - 57?', answer: '27', options: ['25', '27', '29'] },
      { id: 10, type: 'math', question: 'Quanto é 91 - 63?', answer: '28', options: ['26', '28', '30'] },
      { id: 11, type: 'math', question: 'Quanto é 100 - 45?', answer: '55', options: ['53', '55', '57'] },
      { id: 12, type: 'math', question: 'Quanto é 87 - 39?', answer: '48', options: ['46', '48', '50'] },
      { id: 13, type: 'math', question: 'Quanto é 76 - 28?', answer: '48', options: ['46', '48', '50'] },
      { id: 14, type: 'math', question: 'Quanto é 65 - 17?', answer: '48', options: ['46', '48', '50'] },
      { id: 15, type: 'math', question: 'Quanto é 54 - 26?', answer: '28', options: ['26', '28', '30'] },
      { id: 16, type: 'math', question: 'Quanto é 43 - 18?', answer: '25', options: ['23', '25', '27'] },
      { id: 17, type: 'math', question: 'Quanto é 32 - 14?', answer: '18', options: ['16', '18', '20'] },
      { id: 18, type: 'math', question: 'Quanto é 21 - 9?', answer: '12', options: ['10', '12', '14'] },
      { id: 19, type: 'math', question: 'Quanto é 50 - 25?', answer: '25', options: ['23', '25', '27'] },
      { id: 20, type: 'math', question: 'Quanto é 60 - 36?', answer: '24', options: ['22', '24', '26'] },
      { id: 21, type: 'math', question: 'Quanto é 70 - 42?', answer: '28', options: ['26', '28', '30'] },
      { id: 22, type: 'math', question: 'Quanto é 80 - 56?', answer: '24', options: ['22', '24', '26'] },
      { id: 23, type: 'math', question: 'Quanto é 90 - 67?', answer: '23', options: ['21', '23', '25'] },
      { id: 24, type: 'math', question: 'Quanto é 99 - 44?', answer: '55', options: ['53', '55', '57'] },
      { id: 25, type: 'math', question: 'Quanto é 88 - 39?', answer: '49', options: ['47', '49', '51'] },
      { id: 26, type: 'math', question: 'Quanto é 77 - 38?', answer: '39', options: ['37', '39', '41'] },
      { id: 27, type: 'math', question: 'Quanto é 66 - 27?', answer: '39', options: ['37', '39', '41'] },
      { id: 28, type: 'math', question: 'Quanto é 55 - 19?', answer: '36', options: ['34', '36', '38'] },
      { id: 29, type: 'math', question: 'Quanto é 44 - 17?', answer: '27', options: ['25', '27', '29'] },
      { id: 30, type: 'math', question: 'Quanto é 33 - 14?', answer: '19', options: ['17', '19', '21'] }
    ],
    multiplication: [
      { id: 1, type: 'math', question: 'Quanto é 6 × 4?', answer: '24', options: ['22', '24', '26'] },
      { id: 2, type: 'math', question: 'Quanto é 7 × 5?', answer: '35', options: ['30', '35', '40'] },
      { id: 3, type: 'math', question: 'Quanto é 8 × 3?', answer: '24', options: ['22', '24', '26'] },
      { id: 4, type: 'math', question: 'Quanto é 9 × 2?', answer: '18', options: ['16', '18', '20'] },
      { id: 5, type: 'math', question: 'Quanto é 5 × 7?', answer: '35', options: ['30', '35', '40'] },
      { id: 6, type: 'math', question: 'Quanto é 6 × 6?', answer: '36', options: ['34', '36', '38'] },
      { id: 7, type: 'math', question: 'Quanto é 7 × 8?', answer: '56', options: ['54', '56', '58'] },
      { id: 8, type: 'math', question: 'Quanto é 9 × 4?', answer: '36', options: ['34', '36', '38'] },
      { id: 9, type: 'math', question: 'Quanto é 8 × 5?', answer: '40', options: ['38', '40', '42'] },
      { id: 10, type: 'math', question: 'Quanto é 7 × 6?', answer: '42', options: ['40', '42', '44'] },
      { id: 11, type: 'math', question: 'Quanto é 9 × 7?', answer: '63', options: ['61', '63', '65'] },
      { id: 12, type: 'math', question: 'Quanto é 8 × 8?', answer: '64', options: ['62', '64', '66'] },
      { id: 13, type: 'math', question: 'Quanto é 6 × 9?', answer: '54', options: ['52', '54', '56'] },
      { id: 14, type: 'math', question: 'Quanto é 5 × 8?', answer: '40', options: ['38', '40', '42'] },
      { id: 15, type: 'math', question: 'Quanto é 7 × 7?', answer: '49', options: ['47', '49', '51'] },
      { id: 16, type: 'math', question: 'Quanto é 9 × 5?', answer: '45', options: ['43', '45', '47'] },
      { id: 17, type: 'math', question: 'Quanto é 8 × 6?', answer: '48', options: ['46', '48', '50'] },
      { id: 18, type: 'math', question: 'Quanto é 7 × 4?', answer: '28', options: ['26', '28', '30'] },
      { id: 19, type: 'math', question: 'Quanto é 6 × 5?', answer: '30', options: ['28', '30', '32'] },
      { id: 20, type: 'math', question: 'Quanto é 8 × 7?', answer: '56', options: ['54', '56', '58'] },
      { id: 21, type: 'math', question: 'Quanto é 9 × 3?', answer: '27', options: ['25', '27', '29'] },
      { id: 22, type: 'math', question: 'Quanto é 5 × 6?', answer: '30', options: ['28', '30', '32'] },
      { id: 23, type: 'math', question: 'Quanto é 7 × 9?', answer: '63', options: ['61', '63', '65'] },
      { id: 24, type: 'math', question: 'Quanto é 8 × 4?', answer: '32', options: ['30', '32', '34'] },
      { id: 25, type: 'math', question: 'Quanto é 6 × 7?', answer: '42', options: ['40', '42', '44'] },
      { id: 26, type: 'math', question: 'Quanto é 9 × 8?', answer: '72', options: ['70', '72', '74'] },
      { id: 27, type: 'math', question: 'Quanto é 5 × 9?', answer: '45', options: ['43', '45', '47'] },
      { id: 28, type: 'math', question: 'Quanto é 7 × 3?', answer: '21', options: ['19', '21', '23'] },
      { id: 29, type: 'math', question: 'Quanto é 8 × 9?', answer: '72', options: ['70', '72', '74'] },
      { id: 30, type: 'math', question: 'Quanto é 6 × 8?', answer: '48', options: ['46', '48', '50'] }
    ],
    division: [
      { id: 1, type: 'math', question: 'Quanto é 20 ÷ 4?', answer: '5', options: ['4', '5', '6'] },
      { id: 2, type: 'math', question: 'Quanto é 36 ÷ 6?', answer: '6', options: ['5', '6', '7'] },
      { id: 3, type: 'math', question: 'Quanto é 15 ÷ 3?', answer: '5', options: ['4', '5', '6'] },
      { id: 4, type: 'math', question: 'Quanto é 24 ÷ 4?', answer: '6', options: ['5', '6', '7'] },
      { id: 5, type: 'math', question: 'Quanto é 40 ÷ 5?', answer: '8', options: ['7', '8', '9'] },
      { id: 6, type: 'math', question: 'Quanto é 48 ÷ 6?', answer: '8', options: ['7', '8', '9'] },
      { id: 7, type: 'math', question: 'Quanto é 56 ÷ 7?', answer: '8', options: ['7', '8', '9'] },
      { id: 8, type: 'math', question: 'Quanto é 63 ÷ 9?', answer: '7', options: ['6', '7', '8'] },
      { id: 9, type: 'math', question: 'Quanto é 72 ÷ 8?', answer: '9', options: ['8', '9', '10'] },
      { id: 10, type: 'math', question: 'Quanto é 81 ÷ 9?', answer: '9', options: ['8', '9', '10'] },
      { id: 11, type: 'math', question: 'Quanto é 45 ÷ 5?', answer: '9', options: ['8', '9', '10'] },
      { id: 12, type: 'math', question: 'Quanto é 54 ÷ 6?', answer: '9', options: ['8', '9', '10'] },
      { id: 13, type: 'math', question: 'Quanto é 28 ÷ 4?', answer: '7', options: ['6', '7', '8'] },
      { id: 14, type: 'math', question: 'Quanto é 32 ÷ 8?', answer: '4', options: ['3', '4', '5'] },
      { id: 15, type: 'math', question: 'Quanto é 42 ÷ 6?', answer: '7', options: ['6', '7', '8'] },
      { id: 16, type: 'math', question: 'Quanto é 49 ÷ 7?', answer: '7', options: ['6', '7', '8'] },
      { id: 17, type: 'math', question: 'Quanto é 64 ÷ 8?', answer: '8', options: ['7', '8', '9'] },
      { id: 18, type: 'math', question: 'Quanto é 27 ÷ 3?', answer: '9', options: ['8', '9', '10'] },
      { id: 19, type: 'math', question: 'Quanto é 35 ÷ 5?', answer: '7', options: ['6', '7', '8'] },
      { id: 20, type: 'math', question: 'Quanto é 21 ÷ 3?', answer: '7', options: ['6', '7', '8'] },
      { id: 21, type: 'math', question: 'Quanto é 18 ÷ 2?', answer: '9', options: ['8', '9', '10'] },
      { id: 22, type: 'math', question: 'Quanto é 16 ÷ 4?', answer: '4', options: ['3', '4', '5'] },
      { id: 23, type: 'math', question: 'Quanto é 12 ÷ 3?', answer: '4', options: ['3', '4', '5'] },
      { id: 24, type: 'math', question: 'Quanto é 14 ÷ 2?', answer: '7', options: ['6', '7', '8'] },
      { id: 25, type: 'math', question: 'Quanto é 10 ÷ 5?', answer: '2', options: ['1', '2', '3'] },
      { id: 26, type: 'math', question: 'Quanto é 25 ÷ 5?', answer: '5', options: ['4', '5', '6'] },
      { id: 27, type: 'math', question: 'Quanto é 30 ÷ 6?', answer: '5', options: ['4', '5', '6'] },
      { id: 28, type: 'math', question: 'Quanto é 22 ÷ 11?', answer: '2', options: ['1', '2', '3'] },
      { id: 29, type: 'math', question: 'Quanto é 44 ÷ 11?', answer: '4', options: ['3', '4', '5'] },
      { id: 30, type: 'math', question: 'Quanto é 66 ÷ 11?', answer: '6', options: ['5', '6', '7'] }
    ]
  },
  shapes: {
    identify: [
      { id: 1, type: 'shapes', question: 'Qual é a forma?', image: '🔴', answer: 'Círculo', options: ['Quadrado', 'Círculo', 'Triângulo'] },
      { id: 2, type: 'shapes', question: 'Qual figura tem 3 lados?', image: '🔺', answer: 'Triângulo', options: ['Quadrado', 'Círculo', 'Triângulo'] },
      { id: 3, type: 'shapes', question: 'Qual forma tem 4 lados iguais?', answer: 'Quadrado', options: ['Quadrado', 'Retângulo', 'Triângulo'] },
      { id: 4, type: 'shapes', question: 'Quantos lados tem um hexágono?', answer: '6', options: ['5', '6', '7'] },
      { id: 5, type: 'shapes', question: 'Quantos vértices tem um triângulo?', answer: '3', options: ['2', '3', '4'] },
      { id: 6, type: 'shapes', question: 'Qual é a forma de um dado?', image: '🟧', answer: 'Cubo', options: ['Cubo', 'Esfera', 'Pirâmide'] },
      { id: 7, type: 'shapes', question: 'Qual forma tem 5 lados?', answer: 'Pentágono', options: ['Pentágono', 'Hexágono', 'Quadrado'] },
      { id: 8, type: 'shapes', question: 'O signo de mais tem quantos braços?', answer: '4', options: ['3', '4', '5'] },
      { id: 9, type: 'shapes', question: 'Qual é a forma do sol?', image: '☀️', answer: 'Círculo', options: ['Círculo', 'Quadrado', 'Triângulo'] },
      { id: 10, type: 'shapes', question: 'Um retângulo tem quantos lados?', answer: '4', options: ['3', '4', '5'] },
      { id: 11, type: 'shapes', question: 'Qual forma é chamada de octógono?', answer: '8 lados', options: ['6 lados', '8 lados', '10 lados'] },
      { id: 12, type: 'shapes', question: 'Um losango é um tipo de?', answer: 'Quadrado', options: ['Círculo', 'Quadrado', 'Triângulo'] },
      { id: 13, type: 'shapes', question: 'Qual é a forma de um屋顶?', image: '🔺', answer: 'Triângulo', options: ['Triângulo', 'Quadrado', 'Círculo'] },
      { id: 14, type: 'shapes', question: 'Quantas pontas tem uma estrela?', answer: '5', options: ['4', '5', '6'] },
      { id: 15, type: 'shapes', question: 'Um hexágono pode ser dividido em quantos triângulos?', answer: '4', options: ['3', '4', '5'] },
      { id: 16, type: 'shapes', question: 'Qual é a forma de umrelógio?', image: '⭕', answer: 'Círculo', options: ['Círculo', 'Quadrado', 'Retângulo'] },
      { id: 17, type: 'shapes', question: 'Um quadrado é também um?', answer: 'Retângulo', options: ['Triângulo', 'Retângulo', 'Círculo'] },
      { id: 18, type: 'shapes', question: 'Qual forma tem ladoscurvos?', answer: 'Círculo', options: ['Círculo', 'Quadrado', 'Triângulo'] },
      { id: 19, type: 'shapes', question: 'Um triângulo pode ser classificado como?', answer: 'Polígono', options: ['Círculo', 'Polígono', 'Esfera'] },
      { id: 20, type: 'shapes', question: 'Qual é a forma de um得更?', image: '💎', answer: 'Diamante', options: ['Diamante', 'Quadrado', 'Círculo'] },
      { id: 21, type: 'shapes', question: 'Um paralelogramo tem lados?', answer: 'Paralelos', options: ['Curvos', 'Paralelos', 'Iguais'] },
      { id: 22, type: 'shapes', question: 'Qual forma não tem vértices?', answer: 'Círculo', options: ['Círculo', 'Quadrado', 'Triângulo'] },
      { id: 23, type: 'shapes', question: 'Um pentágono tem quantos ângulos?', answer: '5', options: ['4', '5', '6'] },
      { id: 24, type: 'shapes', question: 'A forma de umaboça é um?', answer: 'Esfera', options: ['Círculo', 'Esfera', 'Cubo'] },
      { id: 25, type: 'shapes', question: 'Qual forma tem todos os ângulosiguais?', answer: 'Quadrado', options: ['Quadrado', 'Retângulo', 'Losango'] },
      { id: 26, type: 'shapes', question: 'Umheptágono tem quantos lados?', answer: '7', options: ['6', '7', '8'] },
      { id: 27, type: 'shapes', question: 'Qual é a forma de umaboladerolagem?', image: '🎳', answer: 'Esfera', options: ['Esfera', 'Cubo', 'Círculo'] },
      { id: 28, type: 'shapes', question: 'Um trapézio tem quantos lados?', answer: '4', options: ['3', '4', '5'] },
      { id: 29, type: 'shapes', question: 'Qual forma é maissimples?', answer: 'Ponto', options: ['Ponto', 'Linha', 'Círculo'] },
      { id: 30, type: 'shapes', question: 'Um decágono tem quantos lados?', answer: '10', options: ['8', '10', '12'] }
    ],
    count: [
      { id: 1, type: 'shapes', question: 'Quantos triângulos você vê?', image: ['🔺', '🔺', '🔺', '⬜', '🔺'], answer: '4', options: ['3', '4', '5'] },
      { id: 2, type: 'shapes', question: 'Quantos quadrados há na imagem?', image: ['🟦', '🟦', '🔺', '🟦', '🟦'], answer: '4', options: ['2', '3', '4'] },
      { id: 3, type: 'shapes', question: 'Quantos círculos há?', image: ['🔴', '🔴', '🟥', '🔴', '🔴'], answer: '4', options: ['3', '4', '5'] },
      { id: 4, type: 'shapes', question: 'Quantas estrelas você conta?', image: ['⭐', '⭐', '🟢', '⭐', '⭐'], answer: '4', options: ['3', '4', '5'] },
      { id: 5, type: 'shapes', question: 'Quantos corações aparecem?', image: ['❤️', '🟡', '❤️', '❤️', '❤️'], answer: '4', options: ['3', '4', '5'] },
      { id: 6, type: 'shapes', question: 'Quantos retângulos há?', image: ['🟧', '🟧', '🔺', '🟧', '🟧'], answer: '4', options: ['3', '4', '5'] },
      { id: 7, type: 'shapes', question: 'Quantos hexágonos você conta?', image: ['⬡', '⬡', '⭐', '⬡', '⬡'], answer: '4', options: ['3', '4', '5'] },
      { id: 8, type: 'shapes', question: 'Quantos pentágonos aparecem?', image: ['⬟', '⬟', '🟢', '⬟', '⬟'], answer: '4', options: ['3', '4', '5'] },
      { id: 9, type: 'shapes', question: 'Quantos diamantes você vê?', image: ['♦️', '♦️', '❤️', '♦️', '♦️'], answer: '4', options: ['3', '4', '5'] },
      { id: 10, type: 'shapes', question: 'Quantos quadrados verdes?', image: ['🟩', '🟥', '🟩', '🟥', '🟩'], answer: '3', options: ['2', '3', '4'] },
      { id: 11, type: 'shapes', question: 'Quantos triângulos azuis?', image: ['🔺', '🔵', '🔺', '🔵', '🔺'], answer: '3', options: ['2', '3', '4'] },
      { id: 12, type: 'shapes', question: 'Quantos círculos vermelhos?', image: ['🔴', '🔴', '🔵', '🔴', '🔴'], answer: '4', options: ['3', '4', '5'] },
      { id: 13, type: 'shapes', question: 'Quantas formas geometricas no total?', image: ['🔺', '🔴', '🟥', '⭐', '♦️'], answer: '5', options: ['4', '5', '6'] },
      { id: 14, type: 'shapes', question: 'Quantos quadrados grandes?', image: ['🟦', '⬜', '🟦', '⬜', '🟦'], answer: '3', options: ['2', '3', '4'] },
      { id: 15, type: 'shapes', question: 'Quantos triângulos pequenos?', image: ['🔺', '🔺', '🟥', '🔺', '🔺'], answer: '4', options: ['3', '4', '5'] },
      { id: 16, type: 'shapes', question: 'Quantos corações você encontra?', image: ['❤️', '💛', '❤️', '💛', '❤️'], answer: '3', options: ['2', '3', '4'] },
      { id: 17, type: 'shapes', question: 'Quantas estrelas amarelas?', image: ['⭐', '⭐', '🔵', '⭐', '⭐'], answer: '4', options: ['3', '4', '5'] },
      { id: 18, type: 'shapes', question: 'Quantos octógonos você conta?', image: ['⬛', '⬛', '⭐', '⬛', '⬛'], answer: '4', options: ['3', '4', '5'] },
      { id: 19, type: 'shapes', question: 'Quantos losangos aparecem?', image: ['🔷', '🔷', '🔶', '🔷', '🔷'], answer: '4', options: ['3', '4', '5'] },
      { id: 20, type: 'shapes', question: 'Quantos trapezoides você encontra?', image: ['🔺', '🔺', '🔺', '🔵', '🔺'], answer: '4', options: ['3', '4', '5'] },
      { id: 21, type: 'shapes', question: 'Quantos semicírculos?', image: ['🌙', '🌙', '⭐', '🌙', '🌙'], answer: '4', options: ['3', '4', '5'] },
      { id: 22, type: 'shapes', question: 'Quantas setas você vê?', image: ['➡️', '⬆️', '➡️', '⬆️', '➡️'], answer: '3', options: ['2', '3', '4'] },
      { id: 23, type: 'shapes', question: 'Quantos cubes aparecem?', image: ['📦', '📦', '🧊', '📦', '📦'], answer: '4', options: ['3', '4', '5'] },
      { id: 24, type: 'shapes', question: 'Quantas pirâmides você conta?', image: ['🔺', '🔺', '🟥', '🔺', '🔺'], answer: '4', options: ['3', '4', '5'] },
      { id: 25, type: 'shapes', question: 'Quantos hexágonos verdes?', image: ['🟢', '🟢', '🔵', '🟢', '🟢'], answer: '4', options: ['3', '4', '5'] },
      { id: 26, type: 'shapes', question: 'Quantos círculos amarelos?', image: ['🟡', '🟡', '🔴', '🟡', '🟡'], answer: '4', options: ['3', '4', '5'] },
      { id: 27, type: 'shapes', question: 'Quantos retângulos azuis?', image: ['🔵', '🔵', '🟧', '🔵', '🔵'], answer: '4', options: ['3', '4', '5'] },
      { id: 28, type: 'shapes', question: 'Quantas formas quadradas?', image: ['🟥', '🟥', '🔺', '🟥', '🟥'], answer: '4', options: ['3', '4', '5'] },
      { id: 29, type: 'shapes', question: 'Quantos triângulos vermelhos?', image: ['🔴', '🔴', '🟢', '🔴', '🔴'], answer: '4', options: ['3', '4', '5'] },
      { id: 30, type: 'shapes', question: 'Quantas esferas você encontra?', image: ['⚫', '⚫', '🔵', '⚫', '⚫'], answer: '4', options: ['3', '4', '5'] }
    ]
  },
  spatial: {
    rotate: [
      { id: 1, type: 'shapes', question: 'Se virar um quadrado 90°, qual forma fica?', answer: 'Quadrado', options: ['Círculo', 'Quadrado', 'Triângulo'] },
      { id: 2, type: 'shapes', question: 'Se virar um retângulo de lado, qual forma fica?', answer: 'Retângulo', options: ['Quadrado', 'Retângulo', 'Círculo'] },
      { id: 3, type: 'shapes', question: 'Uma bola tem forma de?', answer: 'Esfera', options: ['Círculo', 'Esfera', 'Cubo'] },
      { id: 4, type: 'shapes', question: 'Se girar um triângulo, fica igual?', answer: 'Sim', options: ['Sim', 'Não', 'Às vezes'] },
      { id: 5, type: 'shapes', question: 'Qual forma fica igual ao girar 90°?', answer: 'Círculo', options: ['Quadrado', 'Círculo', 'Triângulo'] },
      { id: 6, type: 'shapes', question: 'Um quadrado旋转90° fica igual?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 7, type: 'shapes', question: 'Se girar um losango 45°, fica um?', answer: 'Quadrado', options: ['Quadrado', 'Losango', 'Círculo'] },
      { id: 8, type: 'shapes', question: 'Uma roda de carro é um exemplo de?', answer: 'Círculo', options: ['Quadrado', 'Círculo', 'Triângulo'] },
      { id: 9, type: 'shapes', question: 'Se virar um triângulo equilátero, muda?', answer: 'Não', options: ['Sim', 'Não', 'Depends'] },
      { id: 10, type: 'shapes', question: 'Um hexágono regulartem simetria?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 11, type: 'shapes', question: 'Ao girar umCírculo, parece diferente?', answer: 'Não', options: ['Sim', 'Não', 'Depends'] },
      { id: 12, type: 'shapes', question: 'Um octógono regular pode girar em quantas posiçõesiguais?', answer: '8', options: ['4', '6', '8'] },
      { id: 13, type: 'shapes', question: 'Se você girar um triângulo retângulo, muda?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 14, type: 'shapes', question: 'Um pentágono regular tem simetria de rotação?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 15, type: 'shapes', question: 'Qual forma não mudagira 180°?', answer: 'Círculo', options: ['Círculo', 'Quadrado', 'Triângulo'] },
      { id: 16, type: 'shapes', question: 'Se rodar um retângulo 180°, fica igual?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 17, type: 'shapes', question: 'Um triângulo isósceles girado fica igual?', answer: 'Não', options: ['Sim', 'Não', 'Depends'] },
      { id: 18, type: 'shapes', question: 'Qual sólidotem mais simetria?', answer: 'Esfera', options: ['Esfera', 'Cubo', 'Pirâmide'] },
      { id: 19, type: 'shapes', question: 'Um quadrado girado 45° parece um?', answer: 'Losango', options: ['Quadrado', 'Losango', 'Diamante'] },
      { id: 20, type: 'shapes', question: 'Se girar um hexágono 60°, fica igual?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 21, type: 'shapes', question: 'Um diamante é um quadrado?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 22, type: 'shapes', question: 'Ao girar umapirâmide, muda?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 23, type: 'shapes', question: 'Um cilindro girado parece igual?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 24, type: 'shapes', question: 'Se girar um cone, muda a forma?', answer: 'Não', options: ['Sim', 'Não', 'Depends'] },
      { id: 25, type: 'shapes', question: 'Um cubo girado 90° fica igual?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 26, type: 'shapes', question: 'Um triângulo retângulo pode ficar invertido?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 27, type: 'shapes', question: 'Se girar um trapézio, muda?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 28, type: 'shapes', question: 'Um círculo pode ser girado qualquer ângulo?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 29, type: 'shapes', question: 'Um quadrado girado 45° ainda é quadrado?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 30, type: 'shapes', question: 'Se você rodar um losango 180°, fica igual?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] }
    ],
    fold: [
      { id: 1, type: 'shapes', question: 'Se dobrar um quadrado ao meio, que forma você pode obter?', answer: 'Retângulo', options: ['Círculo', 'Retângulo', 'Estrela'] },
      { id: 2, type: 'shapes', question: 'Quantos lados tem um cubo?', answer: '6', options: ['4', '6', '8'] },
      { id: 3, type: 'shapes', question: 'Quantas faces tem um cubo?', answer: '6', options: ['4', '6', '8'] },
      { id: 4, type: 'shapes', question: 'Um dado tem quantas faces?', answer: '6', options: ['4', '6', '8'] },
      { id: 5, type: 'shapes', question: 'Se empilhar 3 cubos, qual formato fica?', answer: 'Retângulo', options: ['Triângulo', 'Retângulo', 'Círculo'] },
      { id: 6, type: 'shapes', question: 'Dobrar um círculo ao meio resulta em?', answer: 'SemiCírculo', options: ['Círculo', 'SemiCírculo', 'Quadrado'] },
      { id: 7, type: 'shapes', question: 'Quantos vértices tem um cubo?', answer: '8', options: ['6', '8', '12'] },
      { id: 8, type: 'shapes', question: 'Um cubo é um tipo de?', answer: 'Paralelepípedo', options: ['Pirâmide', 'Paralelepípedo', 'Esfera'] },
      { id: 9, type: 'shapes', question: 'Se dobrar um retângulo na diagonal, que forma ganha?', answer: 'Triângulo', options: ['Triângulo', 'Quadrado', 'Círculo'] },
      { id: 10, type: 'shapes', question: 'Quantas arestas tem um cubo?', answer: '12', options: ['8', '12', '16'] },
      { id: 11, type: 'shapes', question: 'Um tetraedro tem quantas faces?', answer: '4', options: ['3', '4', '5'] },
      { id: 12, type: 'shapes', question: 'Se você dobrar uma folha ao meio 2 vezes, ganha quantas partes?', answer: '4', options: ['2', '4', '8'] },
      { id: 13, type: 'shapes', question: 'Um prisma triangular tem quantas faces?', answer: '5', options: ['4', '5', '6'] },
      { id: 14, type: 'shapes', question: 'Dobrar um quadrado 3 vezes cria quantas camadas?', answer: '8', options: ['4', '6', '8'] },
      { id: 15, type: 'shapes', question: 'Um octaedro tem quantas faces?', answer: '8', options: ['6', '8', '10'] },
      { id: 16, type: 'shapes', question: 'Se dobrar um papel 4 vezes, quantas dobras faz?', answer: '4', options: ['3', '4', '5'] },
      { id: 17, type: 'shapes', question: 'Quantas faces tem uma pirâmide quadrada?', answer: '5', options: ['4', '5', '6'] },
      { id: 18, type: 'shapes', question: 'Um dodecaedro tem quantas faces?', answer: '12', options: ['10', '12', '14'] },
      { id: 19, type: 'shapes', question: 'Se empilhar 2 cubos, quantas faces ficamvisíveis?', answer: '12', options: ['10', '12', '14'] },
      { id: 20, type: 'shapes', question: 'Um icosaedro tem quantas faces?', answer: '20', options: ['18', '20', '22'] },
      { id: 21, type: 'shapes', question: 'Dobrar uma faixa ao meio cria um?', answer: 'Retângulo', options: ['Quadrado', 'Retângulo', 'Triângulo'] },
      { id: 22, type: 'shapes', question: 'Quantas faces de um cubo você vê de uma vez?', answer: '3', options: ['1', '3', '6'] },
      { id: 23, type: 'shapes', question: 'Um cubo pode ser desmontado em quantos quadrados?', answer: '6', options: ['4', '6', '8'] },
      { id: 24, type: 'shapes', question: 'Se dobrar um hexágono ao meio, ganha um?', answer: 'Trapézio', options: ['Triângulo', 'Trapézio', 'Pentágono'] },
      { id: 25, type: 'shapes', question: 'Quantas arestas tem uma pirâmide triangular?', answer: '6', options: ['4', '6', '8'] },
      { id: 26, type: 'shapes', question: 'Um prisma retangular é também chamado de?', answer: 'Cuboide', options: ['Cubo', 'Cuboide', 'Pirâmide'] },
      { id: 27, type: 'shapes', question: 'Se dobrar um quadrado 2 vezes, qual forma ganha?', answer: 'Quadrado', options: ['Triângulo', 'Quadrado', 'Retângulo'] },
      { id: 28, type: 'shapes', question: 'Quantas faces triangulares tem uma pirâmide?', answer: '4', options: ['3', '4', '5'] },
      { id: 29, type: 'shapes', question: 'Um cubo tem simetria em quantas Faces?', answer: '9', options: ['6', '9', '12'] },
      { id: 30, type: 'shapes', question: 'Se cortar um cubo ao meio, ganha dois?', answer: 'Cuboides', options: ['Cubos', 'Cuboides', 'Triângulos'] }
    ]
  },
  algorithms: {
    directions: [
      { id: 1, type: 'pattern', question: 'Qual é o próximo passo? ⬆️, ➡️, ⬇️, ?', answer: '⬅️', options: ['⬅️', '⬆️', '↗️'] },
      { id: 2, type: 'pattern', question: 'Vire à esquerda 2 vezes. Que direção fica?', answer: 'Direita', options: ['Esquerda', 'Direita', 'Trás'] },
      { id: 3, type: 'pattern', question: 'Complete: ⬆️, ↗️, ➡️, ?', answer: '↘️', options: ['↘️', '⬇️', '↙️'] },
      { id: 4, type: 'pattern', question: 'Gire 90° à direita. Depois 180°. Qual direção?', answer: 'Esquerda', options: ['Esquerda', 'Direita', 'Frente'] },
      { id: 5, type: 'pattern', question: 'Siga: ⬆️×3, ➡️×2. Onde está?', answer: '3 cima, 2 direita', options: ['3 cima, 2 direita', '2 cima, 3 direita', 'Mesmo lugar'] },
      { id: 6, type: 'pattern', question: 'Complete: ⬆️, ⬆️, ➡️, ⬆️, ⬆️, ?', answer: '➡️', options: ['⬆️', '➡️', '⬅️'] },
      { id: 7, type: 'pattern', question: 'Sequência: ↙️, ⬇️, ↘️, ?', answer: '➡️', options: ['➡️', '⬆️', '↖️'] },
      { id: 8, type: 'pattern', question: 'Gire à direita 3 vezes. Qual direção?', answer: 'Esquerda', options: ['Esquerda', 'Direita', 'Frente'] },
      { id: 9, type: 'pattern', question: 'Complete: ⬅️, ⬆️, ➡️, ?', answer: '⬇️', options: ['⬇️', '⬅️', '➡️'] },
      { id: 10, type: 'pattern', question: 'Caminhe 4 passos para frente, vire à direita, ande 2. Onde está?', answer: '4 frente, 2 direita', options: ['4 frente, 2 direita', '2 frente, 4 direita', 'Mesmo lugar'] },
      { id: 11, type: 'pattern', question: 'Padrão: ↖️, ⬆️, ↗️, ➡️, ?', answer: '↘️', options: ['↘️', '⬇️', '↙️'] },
      { id: 12, type: 'pattern', question: 'Se você está olhando para o norte e vira à esquerda, olha para?', answer: 'Oeste', options: ['Oeste', 'Leste', 'Sul'] },
      { id: 13, type: 'pattern', question: 'Complete: ⬇️, ⬅️, ⬆️, ?', answer: '➡️', options: ['➡️', '⬇️', '⬅️'] },
      { id: 14, type: 'pattern', question: 'Gire 270° à direita. Qual direção fica?', answer: 'Esquerda', options: ['Esquerda', 'Direita', 'Frente'] },
      { id: 15, type: 'pattern', question: 'Siga: ➡️×4, ⬇️×3, ⬅️×2. Onde está?', answer: '2 direita, 3 baixo', options: ['2 direita, 3 baixo', '4 direita, 3 baixo', 'Mesmo lugar'] },
      { id: 16, type: 'pattern', question: 'Padrão: ⬆️, ↗️, ➡️, ↘️, ?', answer: '⬇️', options: ['⬇️', '↙️', '⬅️'] },
      { id: 17, type: 'pattern', question: 'Se vir à direita 2 vezes, quantos graus girou?', answer: '180°', options: ['90°', '180°', '270°'] },
      { id: 18, type: 'pattern', question: 'Complete: ⬅️, ⬇️, ➡️, ?', answer: '⬆️', options: ['⬆️', '⬅️', '➡️'] },
      { id: 19, type: 'pattern', question: 'Qual é a direção oposta de leste?', answer: 'Oeste', options: ['Oeste', 'Norte', 'Sul'] },
      { id: 20, type: 'pattern', question: 'Caminhe: ⬆️, ➡️, ⬇️, ⬅️. Para onde está?', answer: 'Mesmo lugar', options: ['Mesmo lugar', 'Frente', 'Lado'] },
      { id: 21, type: 'pattern', question: 'Padrão: ▲, ▼, ▲, ▼, ?', answer: '▲', options: ['▲', '▼', '●'] },
      { id: 22, type: 'pattern', question: 'Se você está no centro e vai para o norte, onde está?', answer: 'Norte do centro', options: ['Norte do centro', 'Sul do centro', 'Centro'] },
      { id: 23, type: 'pattern', question: 'Complete: ↗️, ➡️, ↘️, ⬇️, ?', answer: '↙️', options: ['↙️', '⬅️', '⬆️'] },
      { id: 24, type: 'pattern', question: 'Gire à esquerda 4 vezes. Qual direção?', answer: 'Igual', options: ['Igual', 'Oposta', '90°'] },
      { id: 25, type: 'pattern', question: 'Sequência: ↖️, ⬆️, ↗️, ➡️, ↘️, ⬇️, ?', answer: '↙️', options: ['↙️', '⬅️', '↖️'] },
      { id: 26, type: 'pattern', question: 'Se anda 5 passos para leste e 5 para oeste, onde termina?', answer: 'Mesmo lugar', options: ['Mesmo lugar', '10 leste', '10 oeste'] },
      { id: 27, type: 'pattern', question: 'Complete: ⬆️×2, ➡️×2, ⬇️×2, ?', answer: '⬅️×2', options: ['⬅️×2', '↖️', '➡️'] },
      { id: 28, type: 'pattern', question: 'Qual direção você olha se virar 135° à direita partindo do norte?', answer: 'Sudeste', options: ['Sudeste', 'Noroeste', 'Leste'] },
      { id: 29, type: 'pattern', question: 'Padrão: ●, ■, ◆, ●, ?', answer: '■', options: ['■', '◆', '★'] },
      { id: 30, type: 'pattern', question: 'Se vira 360°, para onde olha?', answer: 'Igual', options: ['Igual', 'Oposta', 'Frente'] }
    ],
    sequence: [
      { id: 1, type: 'pattern', question: 'Siga a rota: 2 passos pra frente, 1 para a direita. Para onde está de frente em relação à partida?', answer: 'Direita', options: ['Esquerda', 'Frente', 'Direita'] },
      { id: 2, type: 'pattern', question: 'Sequência: ⬆️, ⬆️, ➡️, ⬆️, ⬆️, ?', answer: '➡️', options: ['⬆️', '➡️', '⬅️'] },
      { id: 3, type: 'pattern', question: 'Caminhe: ➡️, ⬆️, ⬅️, ⬇️. Onde você está?', answer: 'Mesmo lugar', options: ['Mesmo lugar', 'Mais à direita', 'Mais arriba'] },
      { id: 4, type: 'pattern', question: 'Repita: ⬆️, ➡️. Primeira vez: ⬆️, ➡️. Segunda vez: ?', answer: '⬆️', options: ['⬆️', '➡️', '⬅️'] },
      { id: 5, type: 'pattern', question: 'Padrão: ▲▼▲▼?', answer: '▲', options: ['▲', '▼', '●'] },
      { id: 6, type: 'pattern', question: 'Sequência: 1, 1, 2, 1, 1, 2, ?', answer: '1', options: ['1', '2', '3'] },
      { id: 7, type: 'pattern', question: 'Qual vem depois? A, B, A, C, A, D, ?', answer: 'A', options: ['A', 'B', 'E'] },
      { id: 8, type: 'pattern', question: 'Padrão: 🔴🔵🟢🔴?', answer: '🔵', options: ['🔵', '🟢', '🔴'] },
      { id: 9, type: 'pattern', question: 'Continue: I, II, III, IV, ?', answer: 'V', options: ['V', 'VI', 'IV'] },
      { id: 10, type: 'pattern', question: 'Sequência: 1, 2, 4, 8, ?', answer: '16', options: ['12', '16', '20'] },
      { id: 11, type: 'pattern', question: 'Qual é o próximo símbolo? ●■◆●?', answer: '■', options: ['■', '◆', '★'] },
      { id: 12, type: 'pattern', question: 'Continue: 2, 4, 6, 8, 10, ?', answer: '12', options: ['11', '12', '14'] },
      { id: 13, type: 'pattern', question: 'Padrão: A, C, E, G, ?', answer: 'I', options: ['H', 'I', 'J'] },
      { id: 14, type: 'pattern', question: 'Sequência: 🔺, 🔴, 🔺, 🔴, 🔺, ?', answer: '🔴', options: ['🔴', '🔺', '🟢'] },
      { id: 15, type: 'pattern', question: 'Continue: 10, 20, 30, 40, 50, ?', answer: '60', options: ['55', '60', '65'] },
      { id: 16, type: 'pattern', question: 'Qual letra vem? A, D, G, J, ?', answer: 'M', options: ['L', 'M', 'N'] },
      { id: 17, type: 'pattern', question: 'Padrão: 1, 4, 9, 16, ?', answer: '25', options: ['21', '25', '30'] },
      { id: 18, type: 'pattern', question: 'Continue: ▢, ○, ▢, ○, ?', answer: '▢', options: ['▢', '○', '△'] },
      { id: 19, type: 'pattern', question: 'Sequência: 3, 6, 9, 12, ?', answer: '15', options: ['14', '15', '16'] },
      { id: 20, type: 'pattern', question: 'Padrão: +, -, +, -, +, ?', answer: '-', options: ['-', '+', '×'] },
      { id: 21, type: 'pattern', question: 'Qual vem depois? 100, 90, 80, 70, ?', answer: '60', options: ['50', '60', '65'] },
      { id: 22, type: 'pattern', question: 'Continue: △, □, △, □, △, ?', answer: '□', options: ['□', '△', '○'] },
      { id: 23, type: 'pattern', question: 'Sequência: 5, 10, 20, 40, 80, ?', answer: '160', options: ['120', '160', '200'] },
      { id: 24, type: 'pattern', question: 'Padrão: ●●●, ●●, ●, ?', answer: '●●', options: ['●●', '●', 'Nenhum'] },
      { id: 25, type: 'pattern', question: 'Qual o próximo número primo?', answer: '11', options: ['9', '11', '12'] },
      { id: 26, type: 'pattern', question: 'Continue: 2, 3, 5, 8, 13, ?', answer: '21', options: ['18', '21', '24'] },
      { id: 27, type: 'pattern', question: 'Padrão: ★, ☆, ★, ☆, ?', answer: '★', options: ['★', '☆', '●'] },
      { id: 28, type: 'pattern', question: 'Sequência: 7, 14, 21, 28, ?', answer: '35', options: ['32', '35', '40'] },
      { id: 29, type: 'pattern', question: 'Continue: ▼, ▼, ▶, ▼, ▼, ?', answer: '▶', options: ['▶', '▼', '◀'] },
      { id: 30, type: 'pattern', question: 'Qual a próxima letra? Z, Y, X, W, ?', answer: 'V', options: ['V', 'U', 'Y'] }
    ]
  },
  weights: {
    comparison: [
      { id: 1, type: 'logic', question: 'A melancia pesa mais que a maçã. A maçã pesa mais que a uva. Qual é a mais leve?', answer: 'Uva', options: ['Melancia', 'Maçã', 'Uva'] },
      { id: 2, type: 'logic', question: 'O elephant é mais pesado que o gato. O gato é mais pesado que o mouse. Qual é mais leve?', answer: 'Mouse', options: ['Elefante', 'Gato', 'Mouse'] },
      { id: 3, type: 'logic', question: 'Qual é mais pesado: 1kg de algodão ou 1kg de ferro?', answer: 'Igual', options: ['Algodão', 'Ferro', 'Igual'] },
      { id: 4, type: 'logic', question: '🟦 > 🟥 > 🟩. Qual é o menor?', answer: '🟩', options: ['🟦', '🟥', '🟩'] },
      { id: 5, type: 'logic', question: 'Ana > Bruno > Carla. Quem é a mais pesada?', answer: 'Ana', options: ['Ana', 'Bruno', 'Carla'] },
      { id: 6, type: 'logic', question: 'O elefante é mais pesado que o leão. O leão é mais pesado que o-raposa. Quem é mais leve?', answer: 'Raposa', options: ['Elefante', 'Leão', 'Raposa'] },
      { id: 7, type: 'logic', question: 'Maria > João > Pedro. Quem é o mais baixo?', answer: 'Pedro', options: ['Maria', 'João', 'Pedro'] },
      { id: 8, type: 'logic', question: 'Qual é mais pesado: 500g de penas ou 500g de chumbo?', answer: 'Igual', options: ['Penas', 'Chumbo', 'Igual'] },
      { id: 9, type: 'logic', question: '🚗 > 🚌 > 🚲. Qual o mais leve?', answer: '🚲', options: ['🚗', '🚌', '🚲'] },
      { id: 10, type: 'logic', question: 'Diamante > Ouro > Prata. Qual é menos valioso?', answer: 'Prata', options: ['Diamante', 'Ouro', 'Prata'] },
      { id: 11, type: 'logic', question: 'O planeta Júpiter é maior que Saturno. Saturno é maior que Marte. Qual é menor?', answer: 'Marte', options: ['Júpiter', 'Saturno', 'Marte'] },
      { id: 12, type: 'logic', question: 'Qual é mais pesado: 1L de água ou 1L de óleo?', answer: 'Água', options: ['Água', 'Óleo', 'Igual'] },
      { id: 13, type: 'logic', question: 'Brasil > Argentina > Uruguai. Qual país é menor?', answer: 'Uruguai', options: ['Brasil', 'Argentina', 'Uruguai'] },
      { id: 14, type: 'logic', question: 'O trem é mais rápido que o carro. O carro é mais rápido que a bicicleta. O que é mais lento?', answer: 'Bicicleta', options: ['Trem', 'Carro', 'Bicicleta'] },
      { id: 15, type: 'logic', question: 'Qual é mais antigo: avô, pai, filho?', answer: 'Avô', options: ['Avô', 'Pai', 'Filho'] },
      { id: 16, type: 'logic', question: 'O oceano Pacífico é maior que o Atlântico. O Atlântico é maior que o Índico. Qual é menor?', answer: 'Índico', options: ['Pacífico', 'Atlântico', 'Índico'] },
      { id: 17, type: 'logic', question: 'Se A > B e B = C, então A > C?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 18, type: 'logic', question: 'Qual é mais alto:girafa, humano, pinguim?', answer: 'Girafa', options: ['Girafa', 'Humano', 'Pinguim'] },
      { id: 19, type: 'logic', question: 'O adulto é mais pesado que a criança. A criança é mais pesada que o bebê. Quem é mais leve?', answer: 'Bebê', options: ['Adulto', 'Criança', 'Bebê'] },
      { id: 20, type: 'logic', question: 'Se 🟥 = 5kg, 🟦 = 10kg, e 🟩 = 15kg, qual é mais pesado?', answer: '🟩', options: ['🟥', '🟦', '🟩'] },
      { id: 21, type: 'logic', question: 'Qual idade é maior:avó, mãe, filha?', answer: 'Avó', options: ['Avó', 'Mãe', 'Filha'] },
      { id: 22, type: 'logic', question: 'O satélite é menor que a lua. A lua é menor que a Terra. O que é maior?', answer: 'Terra', options: ['Satélite', 'Lua', 'Terra'] },
      { id: 23, type: 'logic', question: 'Se 10 maçãs pesam mais que 10 laranjas, então 1 maçã pesa mais que 1 laranja?', answer: 'Não', options: ['Sim', 'Não', 'Depends'] },
      { id: 24, type: 'logic', question: 'Qual é mais profundo: lago, rio, oceano?', answer: 'Oceano', options: ['Lago', 'Rio', 'Oceano'] },
      { id: 25, type: 'logic', question: 'Montanha > Colina > Vale. Qual é mais baixo?', answer: 'Vale', options: ['Montanha', 'Colina', 'Vale'] },
      { id: 26, type: 'logic', question: 'O urso é mais forte que o lobo. O lobo é mais forte que o coelho. Quem é mais fraco?', answer: 'Coelho', options: ['Urso', 'Lobo', 'Coelho'] },
      { id: 27, type: 'logic', question: 'Qual é mais largo: formiga, formiga leão, formigueiro?', answer: 'Formigueiro', options: ['Formiga', 'Formiga leão', 'Formigueiro'] },
      { id: 28, type: 'logic', question: 'Se A = B e B < C, então A < C?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 29, type: 'logic', question: 'Qual objeto é mais velho:bisavô, avô, pai?', answer: 'Bisavô', options: ['Bisavô', 'Avô', 'Pai'] },
      { id: 30, type: 'logic', question: 'O reino animal > reino vegetal > reino fungi. Qual é menos complexo?', answer: 'Fungi', options: ['Animal', 'Vegetal', 'Fungi'] }
    ],
    balance: [
      { id: 1, type: 'math', question: 'Na balança, 2 pesos de 5kg equilibram com um pacote. Quanto pesa o pacote?', answer: '10kg', options: ['5kg', '7kg', '10kg'] },
      { id: 2, type: 'logic', question: '3 maçãs = 1 kg. 1 maçã = ?', answer: '333g', options: ['250g', '333g', '500g'] },
      { id: 3, type: 'logic', question: 'Na balança: 🔵 + 🔵 = 🟢. 🔵 = 2kg. Quanto pesa 🟢?', answer: '4kg', options: ['2kg', '4kg', '6kg'] },
      { id: 4, type: 'logic', question: '5 livros = 2kg. 1 livro = ?', answer: '400g', options: ['300g', '400g', '500g'] },
      { id: 5, type: 'logic', question: '2 pacotes = 6kg. 1 pacote = ?', answer: '3kg', options: ['2kg', '3kg', '4kg'] },
      { id: 6, type: 'logic', question: '3 caixas = 9kg. 1 caixa = ?', answer: '3kg', options: ['2kg', '3kg', '4kg'] },
      { id: 7, type: 'math', question: 'Na balança: ⚖️🔵 = 8kg. 🔵 = 4kg. Quanto é o peso?', answer: '4kg', options: ['2kg', '4kg', '6kg'] },
      { id: 8, type: 'logic', question: '4 bolas = 12kg. 1 bola = ?', answer: '3kg', options: ['2kg', '3kg', '4kg'] },
      { id: 9, type: 'logic', question: 'Se 2 maçãs equilibram 1 laranja, e 1 maçã = 100g, quanto pesa a laranja?', answer: '200g', options: ['150g', '200g', '250g'] },
      { id: 10, type: 'logic', question: '5 tijolos = 10kg. 1 tijolo = ?', answer: '2kg', options: ['1kg', '2kg', '3kg'] },
      { id: 11, type: 'math', question: 'Na balança: 🟥 + 🟥 = 6kg. 1 🟥 = ?', answer: '3kg', options: ['2kg', '3kg', '4kg'] },
      { id: 12, type: 'logic', question: '6 caixas = 12kg. 1 caixa = ?', answer: '2kg', options: ['1kg', '2kg', '3kg'] },
      { id: 13, type: 'logic', question: 'Se 1 livro = 200g, quantos livros equilibram 1kg?', answer: '5', options: ['4', '5', '6'] },
      { id: 14, type: 'logic', question: '3 pacotes de arroz = 6kg. 1 pacote = ?', answer: '2kg', options: ['1kg', '2kg', '3kg'] },
      { id: 15, type: 'math', question: 'Balança: 1🔵 + 2🔴 = 10kg. Se 🔴 = 2kg, quanto pesa 🔵?', answer: '6kg', options: ['4kg', '6kg', '8kg'] },
      { id: 16, type: 'logic', question: '4 latas = 8kg. 1 lata = ?', answer: '2kg', options: ['1kg', '2kg', '3kg'] },
      { id: 17, type: 'logic', question: 'Se 2🔵 = 1🔴 e 🔵 = 3kg, quanto pesa 🔴?', answer: '6kg', options: ['4kg', '6kg', '8kg'] },
      { id: 18, type: 'logic', question: '7 sachês = 14kg. 1 sachê = ?', answer: '2kg', options: ['1kg', '2kg', '3kg'] },
      { id: 19, type: 'math', question: 'Na balança: ⚖️🟩 = 15kg. 🟩 = 5kg. Quanto é o peso?', answer: '5kg', options: ['3kg', '5kg', '10kg'] },
      { id: 20, type: 'logic', question: '8 potes = 16kg. 1 pote = ?', answer: '2kg', options: ['1kg', '2kg', '3kg'] },
      { id: 21, type: 'logic', question: 'Se 3 maçãs equilibram 1 pera, e maçã = 100g, quanto pesa a pera?', answer: '300g', options: ['200g', '300g', '400g'] },
      { id: 22, type: 'logic', question: '9 copos = 18kg. 1 copo = ?', answer: '2kg', options: ['1kg', '2kg', '3kg'] },
      { id: 23, type: 'math', question: 'Balança: 1⭐ + 2⭐ = 9kg. 1 ⭐ = ?', answer: '3kg', options: ['2kg', '3kg', '4kg'] },
      { id: 24, type: 'logic', question: '10 caixas = 20kg. 1 caixa = ?', answer: '2kg', options: ['1kg', '2kg', '3kg'] },
      { id: 25, type: 'logic', question: 'Se 2🔵 = 4kg, quanto pesa cada 🔵?', answer: '2kg', options: ['1kg', '2kg', '3kg'] },
      { id: 26, type: 'logic', question: '11 jars = 22kg. 1 jar = ?', answer: '2kg', options: ['1kg', '2kg', '3kg'] },
      { id: 27, type: 'math', question: 'Na balança: ⚖️🌟 = 25kg. 🌟 = 5kg. Quanto é o peso?', answer: '5kg', options: ['3kg', '5kg', '10kg'] },
      { id: 28, type: 'logic', question: '12 pacotes = 24kg. 1 pacote = ?', answer: '2kg', options: ['1kg', '2kg', '3kg'] },
      { id: 29, type: 'logic', question: 'Se 5 maçãs equilibram 1 melancia, e maçã = 80g, quanto pesa a melancia?', answer: '400g', options: ['300g', '400g', '500g'] },
      { id: 30, type: 'logic', question: '13 pacotes de biscoito = 26kg. 1 pacote = ?', answer: '2kg', options: ['1kg', '2kg', '3kg'] }
    ]
  },
  puzzles: {
    patterns: [
      { id: 1, type: 'puzzle', question: 'Monte o padrão: 🔴🔵🔴?', answer: '🔴', options: ['🔴', '🔵', '🟢'] },
      { id: 2, type: 'puzzle', question: 'Qual peça completa?', answer: '🟦', options: ['🟦', '🔺', '⬜'] },
      { id: 3, type: 'puzzle', question: 'Sequência: ⭐🌙⭐?', answer: '⭐', options: ['⭐', '🌙', '🔆'] },
      { id: 4, type: 'puzzle', question: 'Qual é a próxima forma?', answer: '🔺', options: ['🔺', '🟥', '🟢'] },
      { id: 5, type: 'puzzle', question: 'Complete o quebra-cabeça:', answer: '🟡', options: ['🟡', '🟠', '🔴'] },
      { id: 6, type: 'puzzle', question: 'Padrão: ▲■▲■?', answer: '▲', options: ['▲', '■', '●'] },
      { id: 7, type: 'puzzle', question: 'Qual vem depois: 🔴🟢🔴?', answer: '🟢', options: ['🔴', '🟢', '🔵'] },
      { id: 8, type: 'puzzle', question: 'Sequência: ◆◇◆◇?', answer: '◆', options: ['◆', '◇', '○'] },
      { id: 9, type: 'puzzle', question: 'Complete: ⭐☆⭐?', answer: '⭐', options: ['⭐', '☆', '●'] },
      { id: 10, type: 'puzzle', question: 'Qual peça falta? 🟧🟧🟧❓', answer: '🟧', options: ['🟧', '🔴', '🟦'] },
      { id: 11, type: 'puzzle', question: 'Padrão: 1, 2, 1, 2, ?', answer: '1', options: ['1', '2', '3'] },
      { id: 12, type: 'puzzle', question: 'Sequência: A, B, A, B, ?', answer: 'A', options: ['A', 'B', 'C'] },
      { id: 13, type: 'puzzle', question: 'Qual vem depois: ◀▶◀?', answer: '▶', options: ['▶', '◀', '◆'] },
      { id: 14, type: 'puzzle', question: 'Complete: 💙💛💙?', answer: '💛', options: ['💙', '💛', '💜'] },
      { id: 15, type: 'puzzle', question: 'Padrão: ▼▲▼▲?', answer: '▼', options: ['▼', '▲', '●'] },
      { id: 16, type: 'puzzle', question: 'Qual falta? ■□■□❓', answer: '■', options: ['■', '□', '○'] },
      { id: 17, type: 'puzzle', question: 'Continue: 🔺🟥🔺🟥?', answer: '🔺', options: ['🔺', '🟥', '🟢'] },
      { id: 18, type: 'puzzle', question: 'Sequência: ♠️♥️♠️♥️?', answer: '♠️', options: ['♠️', '♥️', '♦️'] },
      { id: 19, type: 'puzzle', question: 'Complete: ★☆★☆?', answer: '★', options: ['★', '☆', '●'] },
      { id: 20, type: 'puzzle', question: 'Qual vem depois: 🌙☀️🌙?', answer: '☀️', options: ['🌙', '☀️', '⭐'] },
      { id: 21, type: 'puzzle', question: 'Padrão: 101010?', answer: '1', options: ['0', '1', '10'] },
      { id: 22, type: 'puzzle', question: 'Sequência: ■●●■●●?', answer: '■', options: ['■', '●', '◆'] },
      { id: 23, type: 'puzzle', question: 'Complete: 🔵🔴🔵🔴?', answer: '🔵', options: ['🔵', '🔴', '🟢'] },
      { id: 24, type: 'puzzle', question: 'Qual falta? ★★★☆☆', answer: '★', options: ['★', '☆', '●'] },
      { id: 25, type: 'puzzle', question: 'Continue: ▲▼▲▼▲?', answer: '▼', options: ['▲', '▼', '◆'] },
      { id: 26, type: 'puzzle', question: 'Padrão: ♠️♣️♠️♣️?', answer: '♠️', options: ['♠️', '♣️', '♥️'] },
      { id: 27, type: 'puzzle', question: 'Sequência: ███░░?', answer: '█', options: ['█', '░', '▓'] },
      { id: 28, type: 'puzzle', question: 'Complete: 121212?', answer: '1', options: ['1', '2', '3'] },
      { id: 29, type: 'puzzle', question: 'Qual vem depois: ▼▽▼▽?', answer: '▼', options: ['▼', '▽', '◆'] },
      { id: 30, type: 'puzzle', question: 'Padrão: ➰➰➰?', answer: '➰', options: ['➰', '➰', '➰'] }
    ],
    complete: [
      { id: 1, type: 'puzzle', question: 'Qual forma falta no padrão?', items: ['🟦', '🟦', '❓', '🟦'], answer: '🟦', options: ['🟦', '🔴', '🟡'] },
      { id: 2, type: 'puzzle', question: 'Complete a sequência de peças:', items: ['⭐', '⭐', '❓', '⭐'], answer: '⭐', options: ['⭐', '🌙', '🔆'] },
      { id: 3, type: 'puzzle', question: 'Que peça vem agora?', items: ['❤️', '💛', '❤️', '❓'], answer: '❤️', options: ['❤️', '💛', '💙'] },
      { id: 4, type: 'puzzle', question: 'Qual é a próxima peça?', items: ['🔺', '🔺', '🔺', '❓'], answer: '🔺', options: ['🔺', '🟥', '🟢'] },
      { id: 5, type: 'puzzle', question: 'Complete com a peça correta:', items: ['🟣', '🟣', '❓', '🟣'], answer: '🟣', options: ['🟣', '🩷', '🔵'] },
      { id: 6, type: 'puzzle', question: 'Qual elemento falta?', items: ['🔴', '🔴', '❓', '🔴'], answer: '🔴', options: ['🔴', '🔵', '🟢'] },
      { id: 7, type: 'puzzle', question: 'Complete o padrão:', items: ['🟢', '🟢', '❓', '🟢'], answer: '🟢', options: ['🟢', '🟡', '🔵'] },
      { id: 8, type: 'puzzle', question: 'Que forma vem depois?', items: ['◆', '◆', '❓', '◆'], answer: '◆', options: ['◆', '◇', '○'] },
      { id: 9, type: 'puzzle', question: 'Qual estrela falta?', items: ['★', '★', '❓', '★'], answer: '★', options: ['★', '☆', '●'] },
      { id: 10, type: 'puzzle', question: 'Complete a sequência:', items: ['🔵', '🔵', '❓', '🔵'], answer: '🔵', options: ['🔵', '🔴', '🟢'] },
      { id: 11, type: 'puzzle', question: 'Qual número falta?', items: ['1', '1', '❓', '1'], answer: '1', options: ['1', '2', '3'] },
      { id: 12, type: 'puzzle', question: 'Complete com a letra:', items: ['A', 'A', '❓', 'A'], answer: 'A', options: ['A', 'B', 'C'] },
      { id: 13, type: 'puzzle', question: 'Qual símbolo falta?', items: ['●', '●', '❓', '●'], answer: '●', options: ['●', '■', '◆'] },
      { id: 14, type: 'puzzle', question: 'Preencha o espaço:', items: ['🟧', '🟧', '❓', '🟧'], answer: '🟧', options: ['🟧', '🟦', '🟥'] },
      { id: 15, type: 'puzzle', question: 'Qual coração falta?', items: ['❤️', '❤️', '❓', '❤️'], answer: '❤️', options: ['❤️', '💛', '💙'] },
      { id: 16, type: 'puzzle', question: 'Complete o padrão:', items: ['▲', '▲', '❓', '▲'], answer: '▲', options: ['▲', '▼', '●'] },
      { id: 17, type: 'puzzle', question: 'Qual quadrado falta?', items: ['■', '■', '❓', '■'], answer: '■', options: ['■', '□', '○'] },
      { id: 18, type: 'puzzle', question: 'Qual forma vem depois?', items: ['◀', '◀', '❓', '◀'], answer: '◀', options: ['◀', '▶', '◆'] },
      { id: 19, type: 'puzzle', question: 'Complete a sequência:', items: ['▼', '▼', '❓', '▼'], answer: '▼', options: ['▼', '▲', '◆'] },
      { id: 20, type: 'puzzle', question: 'Qual círculo falta?', items: ['○', '○', '❓', '○'], answer: '○', options: ['○', '●', '◎'] },
      { id: 21, type: 'puzzle', question: 'Qual elemento falta?', items: ['♠️', '♠️', '❓', '♠️'], answer: '♠️', options: ['♠️', '♥️', '♦️'] },
      { id: 22, type: 'puzzle', question: 'Complete o padrão:', items: ['★', '★', '❓', '★'], answer: '★', options: ['★', '☆', '☼'] },
      { id: 23, type: 'puzzle', question: 'Qual triângulo falta?', items: ['🔺', '🔺', '❓', '🔺'], answer: '🔺', options: ['🔺', '🔻', '🔷'] },
      { id: 24, type: 'puzzle', question: 'Preencha o espaço:', items: ['▢', '▢', '❓', '▢'], answer: '▢', options: ['▢', '▣', '▤'] },
      { id: 25, type: 'puzzle', question: 'Qual diamante falta?', items: ['♦️', '♦️', '❓', '♦️'], answer: '♦️', options: ['♦️', '♠️', '♣️'] },
      { id: 26, type: 'puzzle', question: 'Complete:', items: ['❓', '❓', '❓', '❓'], answer: '🔴', options: ['🔴', '🔵', '🟢'] },
      { id: 27, type: 'puzzle', question: 'Qual peça falta?', items: ['☀️', '☀️', '❓', '☀️'], answer: '☀️', options: ['☀️', '🌙', '⭐'] },
      { id: 28, type: 'puzzle', question: 'Complete a sequência:', items: ['🌙', '🌙', '❓', '🌙'], answer: '🌙', options: ['🌙', '☀️', '🌟'] },
      { id: 29, type: 'puzzle', question: 'Qual forma falta?', items: ['🎵', '🎵', '❓', '🎵'], answer: '🎵', options: ['🎵', '🎶', '🎼'] },
      { id: 30, type: 'puzzle', question: 'Complete o quebra-cabeça:', items: ['🎯', '🎯', '❓', '🎯'], answer: '🎯', options: ['🎯', '🎲', '🎳'] }
    ]
  },
  science: {
    nature: [
      { id: 1, type: 'science', question: 'O que as plantas precisam para crescer?', answer: 'Água e luz', options: ['Água e luz', 'Açúcar', 'Pedras'] },
      { id: 2, type: 'science', question: 'De onde vem a energia do sol?', answer: 'É uma estrela', options: ['É uma estrela', 'Do espaço', 'Da lua'] },
      { id: 3, type: 'science', question: 'O que acontece com a água no calor?', answer: 'Evapora', options: ['Evapora', 'Congela', 'Ganha cor'] },
      { id: 4, type: 'science', question: 'De que cor é o céu durante o dia?', answer: 'Azul', options: ['Azul', 'Verde', 'Vermelho'] },
      { id: 5, type: 'science', question: 'O que as abelhas fazem?', answer: 'Mel', options: ['Mel', 'Seda', 'Lã'] },
      { id: 6, type: 'science', question: 'As plantas fazem fotossíntese usando?', answer: 'Luz solar', options: ['Luz solar', 'Água escura', 'Solo'] },
      { id: 7, type: 'science', question: 'O que a chuva fornece às plantas?', answer: 'Água', options: ['Água', 'Fogo', 'Calor'] },
      { id: 8, type: 'science', question: 'As flores servem para?', answer: 'Reprodução', options: ['Reprodução', 'Comida', 'Árvore'] },
      { id: 9, type: 'science', question: 'O que são as raízes?', answer: 'Absorvem água', options: ['Absorvem água', 'Fazem flores', 'Criam folhas'] },
      { id: 10, type: 'science', question: 'As folhas fazem parte da planta?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 11, type: 'science', question: 'O que é uma semente?', answer: 'Parte da planta', options: ['Parte da planta', 'Animal', 'Pedra'] },
      { id: 12, type: 'science', question: 'As árvores são plantas?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 13, type: 'science', question: 'O que acontece com a planta no inverno?', answer: 'Pára de crescer', options: ['Pára de crescer', 'Morre', 'Floresce'] },
      { id: 14, type: 'science', question: 'As plantas precisam de ar?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 15, type: 'science', question: 'O que é a seiva?', answer: 'Líquido da planta', options: ['Líquido da planta', 'Água do rio', 'Sangramento'] },
      { id: 16, type: 'science', question: 'Qual parte da planta faz a fotossíntese?', answer: 'Folhas', options: ['Folhas', 'Raiz', 'Caule'] },
      { id: 17, type: 'science', question: 'O que os fungoscriam?', answer: 'Esporos', options: ['Esporos', 'Flores', 'Frutos'] },
      { id: 18, type: 'science', question: 'As algas são plantas?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 19, type: 'science', question: 'O que é a polinização?', answer: 'Transporte de pólen', options: ['Transporte de pólen', 'Crescimento', 'Reprodução animal'] },
      { id: 20, type: 'science', question: 'As samambaias têm flores?', answer: 'Não', options: ['Sim', 'Não', 'Depends'] },
      { id: 21, type: 'science', question: 'O que é um ecossistema?', answer: 'Ambiente natural', options: ['Ambiente natural', 'Cidade', 'Fábrica'] },
      { id: 22, type: 'science', question: 'As plantas respiram?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 23, type: 'science', question: 'O que é a fotossíntese?', answer: 'Produção de alimento', options: ['Produção de alimento', 'Respiração', 'Crescimento'] },
      { id: 24, type: 'science', question: 'Os musgos precisam de água?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 25, type: 'science', question: 'O que é uma floresta?', answer: 'Conjunto de árvores', options: ['Conjunto de árvores', 'Deserto', 'Praia'] },
      { id: 26, type: 'science', question: 'As raízes fixam a planta no?', answer: 'Solo', options: ['Solo', 'Água', 'Ar'] },
      { id: 27, type: 'science', question: 'O que é uma árvore caduca?', answer: 'Perde folhas', options: ['Perde folhas', 'Nunca morre', 'só cresce'] },
      { id: 28, type: 'science', question: 'As plantas podem ser parasitas?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 29, type: 'science', question: 'O que é a germinação?', answer: 'Crescimento da semente', options: ['Crescimento da semente', 'Morte da planta', 'Florescimento'] },
      { id: 30, type: 'science', question: 'As plantas precisam de nutrientes?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] }
    ],
    animals: [
      { id: 1, type: 'science', question: 'Qual animal é mamífero?', answer: '🐶', options: ['🐶', '🐟', '🐦'] },
      { id: 2, type: 'science', question: 'Quantas pernas tem uma aranha?', answer: '8', options: ['6', '8', '10'] },
      { id: 3, type: 'science', question: 'As aves têm...?', answer: 'Penas', options: ['Penas', 'Escamas', 'Pelos'] },
      { id: 4, type: 'science', question: 'Qual é o maior oceano?', answer: 'Pacífico', options: ['Pacífico', 'Atlântico', 'Índico'] },
      { id: 5, type: 'science', question: 'O que os peixes usam para respirar?', answer: 'Branquias', options: ['Pulmões', 'Branquias', 'Penas'] },
      { id: 6, type: 'science', question: 'Qual animal é reptil?', answer: '🐍', options: ['🐍', '🐶', '🐦'] },
      { id: 7, type: 'science', question: 'As cobras têm quantas vértebras?', answer: 'Muitas', options: ['Uma', 'Duas', 'Muitas'] },
      { id: 8, type: 'science', question: 'O golfinho é um?', answer: 'Mamífero', options: ['Peixe', 'Mamífero', 'Réptil'] },
      { id: 9, type: 'science', question: 'Quantas asas tem uma borboleta?', answer: '4', options: ['2', '4', '6'] },
      { id: 10, type: 'science', question: 'Os insetos têm quantas pernas?', answer: '6', options: ['4', '6', '8'] },
      { id: 11, type: 'science', question: 'Qual é o maior animal do mundo?', answer: 'Baleia azul', options: ['Elefante', 'Baleia azul', 'Girafa'] },
      { id: 12, type: 'science', question: 'As tartarugas são?', answer: 'Répteis', options: ['Mamíferos', 'Répteis', 'Anfíbios'] },
      { id: 13, type: 'science', question: 'O que os ruminantescomem?', answer: 'Plantas', options: ['Plantas', 'Carne', 'Insetos'] },
      { id: 14, type: 'science', question: 'Quantos dedos tem um gato?', answer: '5', options: ['4', '5', '6'] },
      { id: 15, type: 'science', question: 'Os crocodilos são répteis?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 16, type: 'science', question: 'Qual ave não voa?', answer: 'Pinguim', options: ['Pinguim', 'Papagaio', 'Águia'] },
      { id: 17, type: 'science', question: 'Os tubarões são peixes?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 18, type: 'science', question: 'Quantas asas tem um besouro?', answer: '4', options: ['2', '4', '6'] },
      { id: 19, type: 'science', question: 'Oque é um marsupial?', answer: 'Animal com bolsa', options: ['Animal aquático', 'Animal com bolsa', 'Ave'] },
      { id: 20, type: 'science', question: 'As libélulas são?', answer: 'Insetos', options: ['Aves', 'Insetos', 'Mamíferos'] },
      { id: 21, type: 'science', question: 'Qual animal tem cauda preênsil?', answer: 'Macaco', options: ['Macaco', 'Cão', 'Gato'] },
      { id: 22, type: 'science', question: 'Os sapos são?', answer: 'Anfíbios', options: ['Répteis', 'Anfíbios', 'Peixes'] },
      { id: 23, type: 'science', question: 'Quantos一颗tem uma lesma?', answer: '4', options: ['2', '4', '6'] },
      { id: 24, type: 'science', question: 'Oque distingue os mamíferos?', answer: 'Pelos ou cabelos', options: ['Penas', 'Pelos ou cabelos', 'Escamas'] },
      { id: 25, type: 'science', question: 'As lontras são?', answer: 'Mamíferos', options: ['Peixes', 'Mamíferos', 'Aves'] },
      { id: 26, type: 'science', question: 'Quantas nadadeiras tem um peixe?', answer: 'Várias', options: ['Uma', 'Duas', 'Várias'] },
      { id: 27, type: 'science', question: 'Oque é o bico de um pássaro?', answer: 'Estrutura óssea', options: ['Pena', 'Estrutura óssea', 'Pluma'] },
      { id: 28, type: 'science', question: 'Os escorpiões são?', answer: 'Aracnídeos', options: ['Insetos', 'Aracnídeos', 'Crustáceos'] },
      { id: 29, type: 'science', question: 'Qual é o menor mamífero?', answer: 'Morcego', options: ['Morcego', 'Camundongo', 'Toupeira'] },
      { id: 30, type: 'science', question: 'As salamandras são?', answer: 'Anfíbios', options: ['Répteis', 'Anfíbios', 'Peixes'] }
    ],
    weather: [
      { id: 1, type: 'science', question: 'A água vira gelo quando...?', answer: 'Esfria muito', options: ['Esfria muito', 'Esquenta', 'Evapora'] },
      { id: 2, type: 'science', question: 'Quando chove, vem das...?', answer: 'Nuvens', options: ['Nuvens', 'Sol', 'Vento'] },
      { id: 3, type: 'science', question: 'O que aparece no céu à noite?', answer: 'Lua e estrelas', options: ['Lua e estrelas', 'Sol', 'Nuvens'] },
      { id: 4, type: 'science', question: 'Qual é a estação mais quente?', answer: 'Verão', options: ['Verão', 'Inverno', 'Primavera'] },
      { id: 5, type: 'science', question: 'O vento é...?', answer: 'Ar em movimento', options: ['Ar em movimento', 'Água correndo', 'Calor do sol'] },
      { id: 6, type: 'science', question: 'O que é o arco-íris?', answer: 'Luz do sol na chuva', options: ['Luz do sol na chuva', 'Nuvem colorida', 'Chuva forte'] },
      { id: 7, type: 'science', question: 'A neve é...?', answer: 'Água congelada', options: ['Água congelada', 'Gelo branco', 'Água salgada'] },
      { id: 8, type: 'science', question: 'Oque causa o trovão?', answer: 'Relâmpago', options: ['Relâmpago', 'Chuva', 'Vento'] },
      { id: 9, type: 'science', question: 'As nuvens são feitas de...?', answer: 'Vapor de água', options: ['Vapor de água', 'Fumo', 'Ar'] },
      { id: 10, type: 'science', question: 'O sol aparece mais no...?', answer: 'Dia', options: ['Dia', 'Noite', 'Sempre'] },
      { id: 11, type: 'science', question: 'A névoa é...?', answer: 'Nuvem no chão', options: ['Nuvem no chão', 'Chuva leve', 'Vento frio'] },
      { id: 12, type: 'science', question: 'Oque é o granizo?', answer: 'Gelo pequeno', options: ['Gelo pequeno', 'Neve dura', 'Água gelada'] },
      { id: 13, type: 'science', question: 'Qual é a estação mais fria?', answer: 'Inverno', options: ['Inverno', 'Verão', 'Outono'] },
      { id: 14, type: 'science', question: 'Oque causa o vento?', answer: 'Diferença de pressão', options: ['Diferença de pressão', 'Chuva', 'Sol'] },
      { id: 15, type: 'science', question: 'As estações mudam por causa da...?', answer: 'Terra ao sol', options: ['Terra ao sol', 'Lua', 'Estrelas'] },
      { id: 16, type: 'science', question: 'Oque é a geada?', answer: 'Gelo fino', options: ['Gelo fino', 'Neve', 'Orvalho'] },
      { id: 17, type: 'science', question: 'Quandose forma uma tempestade?', answer: 'Muita nuvens', options: ['Muita nuvens', 'Sol forte', 'Vento leve'] },
      { id: 18, type: 'science', question: 'Oque é a secura?', answer: 'Ausência de chuva', options: ['Ausência de chuva', 'Calor', 'Vento'] },
      { id: 19, type: 'science', question: 'Oque são os furacões?', answer: 'Ventos muito fortes', options: ['Ventos muito fortes', 'Chuva', 'Neve'] },
      { id: 20, type: 'science', question: 'Oque é o orvalho?', answer: 'Água nas plantas', options: ['Água nas plantas', 'Chuva', 'Gelo'] },
      { id: 21, type: 'science', question: 'A primavera vem depois do...?', answer: 'Inverno', options: ['Inverno', 'Verão', 'Outono'] },
      { id: 22, type: 'science', question: 'Oque é um ciclone?', answer: 'Vento em círculo', options: ['Vento em círculo', 'Chuva', 'Calor'] },
      { id: 23, type: 'science', question: 'Ooutono vem antes do...?', answer: 'Inverno', options: ['Inverno', 'Verão', 'Primavera'] },
      { id: 24, type: 'science', question: 'Oque é a humidade?', answer: 'Água no ar', options: ['Água no ar', 'Calor', 'Vento'] },
      { id: 25, type: 'science', question: 'Quandovemos o arco-íris?', answer: 'Sol e chuva', options: ['Sol e chuva', 'Só chuva', 'Só sol'] },
      { id: 26, type: 'science', question: 'Oque é a precipitação?', answer: 'Água que cai', options: ['Água que cai', 'Vento', 'Sol'] },
      { id: 27, type: 'science', question: 'Oque causa as estações?', answer: 'Inclinação da Terra', options: ['Inclinação da Terra', 'Distância do sol', 'Lua'] },
      { id: 28, type: 'science', question: 'Oque é um tsunami?', answer: 'Onda no mar', options: ['Onda no mar', 'Vento', 'Chuva'] },
      { id: 29, type: 'science', question: 'Oque é a frente fria?', answer: 'Massa de ar frio', options: ['Massa de ar frio', 'Chuva', 'Sol'] },
      { id: 30, type: 'science', question: 'Oque é a temperatura?', answer: 'Quente ou frio', options: ['Quente ou frio', 'Água', 'Vento'] }
    ]
  },
  magicCreatures: {
    fantasy: [
      { id: 1, type: 'magic', question: 'Qual criatura tem chifre mágico?', answer: '🦄 Unicórnio', options: ['🦄 Unicórnio', '🐉 Dragão', '🦉 Coruja'] },
      { id: 2, type: 'magic', question: 'Fada grande que protege:', answer: '🦅 Grifo', options: ['🦅 Grifo', '🦄 Unicórnio', '🧜‍♀️ Sereia'] },
      { id: 3, type: 'magic', question: 'Criatura pequena com asas:', answer: '🧚 Fada', options: ['🧚 Fada', '🐝 Abelha', '🦋 Borboleta'] },
      { id: 4, type: 'magic', question: 'Feito de magia, vive em castelos:', answer: '👻 Fantasma', options: ['👻 Fantasma', '🧟 Zumbi', '🧞 Gênio'] },
      { id: 5, type: 'magic', question: 'Velho e sábio, natureza:', answer: '🧙‍♂️ Mago', options: ['🧙‍♂️ Mago', '🤴 Rei', '👸 Rainha'] },
      { id: 6, type: 'magic', question: 'Criatura que troca de forma?', answer: '🐺 Lobisomem', options: ['🐺 Lobisomem', '🦊 Raposa', '🐻 Urso'] },
      { id: 7, type: 'magic', question: 'Vive na água, nada rapido:', answer: '🧜‍♀️ Sereia', options: ['🧜‍♀️ Sereia', '🐠 Peixe', '🦀 Caranguejo'] },
      { id: 8, type: 'magic', question: 'Dono de mágico, vive na lâmpada:', answer: '🧞 Gênio', options: ['🧞 Gênio', '🧙‍♂️ Mago', '🧚 Fada'] },
      { id: 9, type: 'magic', question: 'Tem chifre e corpo de cavalo:', answer: '🦄 Unicórnio', options: ['🦄 Unicórnio', '🐴 Cavalo', '🦌 Cervo'] },
      { id: 10, type: 'magic', question: 'Pequeno objeto mágico que voa:', answer: '🧚 Fada', options: ['🧚 Fada', '🦋 Borboleta', '🐝 Abelha'] },
      { id: 11, type: 'magic', question: 'Monstro grande, corpo de leão:', answer: '🦁 Químera', options: ['🦁 Químera', '🦁 Leão', '🐯 Tigre'] },
      { id: 12, type: 'magic', question: 'Criatura que renasce das cinzas:', answer: '🦅 Fênix', options: ['🦅 Fênix', '🦅 Águia', '🦉 Coruja'] },
      { id: 13, type: 'magic', question: 'Homem com cauda de peixe:', answer: '🧜 Tritão', options: ['🧜 Tritão', '🧜‍♀️ Sereia', '🐟 Peixe'] },
      { id: 14, type: 'magic', question: 'Vive nas árvores, natureza:', answer: '🧝 Elfo', options: ['🧝 Elfo', '🧙‍♂️ Mago', '🧚 Fada'] },
      { id: 15, type: 'magic', question: 'Criatura com corpo de touro:', answer: '🐂 Minotauro', options: ['🐂 Minotauro', '🐃 Búfalo', '🐄 Touro'] },
      { id: 16, type: 'magic', question: 'Tem corpo de homem e asas:', answer: '🧚 Anjo', options: ['🧚 Anjo', '🦅 Pássaro', '🧚 Fada'] },
      { id: 17, type: 'magic', question: 'Homem que se transforma em urso:', answer: '🐻 Lobisomem', options: ['🐻 Lobisomem', '🐻 Urso', '🦊 Raposa'] },
      { id: 18, type: 'magic', question: 'Criatura com vários olhos:', answer: '👁️ Cíclope', options: ['👁️ Cíclope', '👁️ Olho', '👀 Monstro'] },
      { id: 19, type: 'magic', question: 'Vive em montanhas, protegetesouro:', answer: '🐲 Dragão', options: ['🐲 Dragão', '🐉 Dragão', '🦅 Grifo'] },
      { id: 20, type: 'magic', question: 'Sem corpo, só espírito:', answer: '👻 Fantasma', options: ['👻 Fantasma', '🧟 Zumbi', '💀 Caveira'] },
      { id: 21, type: 'magic', question: 'Criatura que se esquiva da luz:', answer: '🧛 Vampiro', options: ['🧛 Vampiro', '👻 Fantasma', '🧟 Zumbi'] },
      { id: 22, type: 'magic', question: 'Tem asas e corpo de leão:', answer: '🦅 Grifo', options: ['🦅 Grifo', '🦁 Leão', '🦅 Águia'] },
      { id: 23, type: 'magic', question: 'Pequeno ser mágico das flores:', answer: '🧚 Dust', options: ['🧚 Dust', '🧚 Fada', '🐝 Abelha'] },
      { id: 24, type: 'magic', question: 'Dono do mar, tem tridente:', answer: '🔱 Netuno', options: ['🔱 Netuno', '🧜‍♀️ Sereia', '🌊 Poseidon'] },
      { id: 25, type: 'magic', question: 'Criatura que usa magia paraocultar:', answer: '🧙‍♂️bruxo', options: ['🧙‍♂️bruxo', '🧙‍♂️ Mago', '🧝 Elfo'] },
      { id: 26, type: 'magic', question: 'Corpo de mulher, asas de borboleta:', answer: '🧚 Silva', options: ['🧚 Silva', '🧚 Fada', '🦋 Borboleta'] },
      { id: 27, type: 'magic', question: 'Tem chifres e cascos:', answer: '🐐 Sátiro', options: ['🐐 Sátiro', '🐐 Cabra', '🦄 Unicórnio'] },
      { id: 28, type: 'magic', question: 'Homem com corpo de cavalo:', answer: '🐴 Centauro', options: ['🐴 Centauro', '🐴 Cavalo', '🧝 Elfo'] },
      { id: 29, type: 'magic', question: 'Criatura que vive no espelho:', answer: '🪞 Espelho', options: ['🪞 Espelho', '👻 Fantasma', '🧚 Fada'] },
      { id: 30, type: 'magic', question: 'Tem coroa e vive nas nuvens:', answer: '👑 Nuvens', options: ['👑 Nuvens', '👼 Anjo', '☁️ Nuvem'] }
    ],
    mythical: [
      { id: 1, type: 'magic', question: 'Criatura que cospe fogo:', answer: '🐉 Dragão', options: ['🐉 Dragão', '🦄 Unicórnio', '🧚 Fada'] },
      { id: 2, type: 'magic', question: 'Vive no mar, metade peixe:', answer: '🧜‍♀️ Sereia', options: ['🧜‍♀️ Sereia', '🐬 Golfinho', '🦀 Caranguejo'] },
      { id: 3, type: 'magic', question: 'Criatura rápida com asas:', answer: '🦅 Fênix', options: ['🦅 Fênix', '🦋 Borboleta', '🐦 Pássaro'] },
      { id: 4, type: 'magic', question: 'Vive nas florestas, dono da lua:', answer: '🐺 Lobisomem', options: ['🐺 Lobisomem', '🦊 Raposa', '🐻 Urso'] },
      { id: 5, type: 'magic', question: 'Guardião de tesouros:', answer: '🐲 Dragão', options: ['🐲 Dragão', '🦁 Leão', '🐺 Lobo'] },
      { id: 6, type: 'magic', question: 'Monstro marinho com muitas cabeças:', answer: '🐙 Hidra', options: ['🐙 Hidra', '🐙 Polvo', '🐡 Peixe'] },
      { id: 7, type: 'magic', question: 'Criatura com corpo de leão e cabeça de homem:', answer: '🦁 Esfinge', options: ['🦁 Esfinge', '🦁 Leão', '👤 Humano'] },
      { id: 8, type: 'magic', question: 'Animal猜忌 que fala:', answer: '🦜 Papagaio', options: ['🦜 Papagaio', '🦅 Águia', '🦉 Coruja'] },
      { id: 9, type: 'magic', question: 'Cavalo alado que voa:', answer: '🐴 Pégaso', options: ['🐴 Pégaso', '🐴 Cavalo', '🦅 Pássaro'] },
      { id: 10, type: 'magic', question: 'Criatura que lança raios:', answer: '⚡ Trovão', options: ['⚡ Trovão', '🐲 Dragão', '⛈️ Tempestade'] },
      { id: 11, type: 'magic', question: 'Homem-peixe das profundezas:', answer: '🧜 Tritão', options: ['🧜 Tritão', '🐟 Peixe', '🧜‍♀️ Sereia'] },
      { id: 12, type: 'magic', question: 'Monstro com corpo de cavalo e asas:', answer: '🐴 Hipogrifo', options: ['🐴 Hipogrifo', '🐴 Pégaso', '🦅 Grifo'] },
      { id: 13, type: 'magic', question: 'Criatura com corpo de urso e cabeça de leão:', answer: '🐻 Manticora', options: ['🐻 Manticora', '🐻 Urso', '🦁 Leão'] },
      { id: 14, type: 'magic', question: 'Gato mágico que traz sorte:', answer: '🐱 Gato da sorte', options: ['🐱 Gato da sorte', '🐱 Gato', '🐈 Felino'] },
      { id: 15, type: 'magic', question: 'Cão de três cabeças:', answer: '🐕 Cérbero', options: ['🐕 Cérbero', '🐕 Cão', '🐺 Lobo'] },
      { id: 16, type: 'magic', question: 'Criatura que mora em árvores:', answer: '🌳 Treant', options: ['🌳 Treant', '🌲 Árvore', '🧝 Elfo'] },
      { id: 17, type: 'magic', question: 'Coelho mágico que fala:', answer: '🐰 Coelho mágico', options: ['🐰 Coelho mágico', '🐇 Coelho', '🐇 Leporídeo'] },
      { id: 18, type: 'magic', question: 'Rato que fala e usa magia:', answer: '🐭 Rato mágico', options: ['🐭 Rato mágico', '🐀 Rato', '🐁 Roedor'] },
      { id: 19, type: 'magic', question: 'Coruja que tem poderes:', answer: '🦉 Coruja mágica', options: ['🦉 Coruja mágica', '🦉 Coruja', '🦉 Ave'] },
      { id: 20, type: 'magic', question: 'Cobra gigante que fala:', answer: '🐍 Naga', options: ['🐍 Naga', '🐍 Cobra', '🐍 Serpente'] },
      { id: 21, type: 'magic', question: 'Raposa com muitos rabos:', answer: '🦊 Raposa de nove vidas', options: ['🦊 Raposa de nove vidas', '🦊 Raposa', '🦊 Vulpes'] },
      { id: 22, type: 'magic', question: 'Urso que é rei dos animais:', answer: '🐻 Urso mágico', options: ['🐻 Urso mágico', '🐻 Urso', '🐻 Ursidae'] },
      { id: 23, type: 'magic', question: 'Criaturaque vive no fogo:', answer: '🔥 Salamandra', options: ['🔥 Salamandra', '🦎 Lagarto', '🐸 Sapo'] },
      { id: 24, type: 'magic', question: 'Peixe que pode prevertempestades:', answer: '🐟 Peixe previsão', options: ['🐟 Peixe previsão', '🐠 Peixe', '🐡 Peixe'] },
      { id: 25, type: 'magic', question: 'Touro com asas:', answer: '🐂 Minotauro voador', options: ['🐂 Minotauro voador', '🐂 Touro', '🐂 Minotauro'] },
      { id: 26, type: 'magic', question: 'Vaca que produz leite mágico:', answer: '🥛 Vaca mágica', options: ['🥛 Vaca mágica', '🐄 Vaca', '🐄 Bovino'] },
      { id: 27, type: 'magic', question: 'Cabra que Salta nas nuvens:', answer: '🐐 Cabra mágica', options: ['🐐 Cabra mágica', '🐐 Cabra', '🐐 Caprino'] },
      { id: 28, type: 'magic', question: 'Lobo quehowls para a lua:', answer: '🐺 Lobo lunar', options: ['🐺 Lobo lunar', '🐺 Lobo', '🐺 Canídeo'] },
      { id: 29, type: 'magic', question: 'Tigre que pode se esconder:', answer: '🐅 Tigre invisível', options: ['🐅 Tigre invisível', '🐅 Tigre', '🐯 Felino'] },
      { id: 30, type: 'magic', question: 'Pavão com cauda mágica:', answer: '🦚 Pavão mágico', options: ['🦚 Pavão mágico', '🦚 Pavão', '🦚 Ave'] }
    ]
  },
  memory: {
    recall: [
      { id: 1, type: 'memory', question: 'Lembre dos itens: 🍎🍌🍇. Qual estava no meio?', answer: '🍌', options: ['🍌', '🍎', '🍇'] },
      { id: 2, type: 'memory', question: 'Sequência: 🐶🐱🐸. Qual era o primeiro?', answer: '🐶', options: ['🐶', '🐱', '🐸'] },
      { id: 3, type: 'memory', question: 'Itens: ⭐🌙☀️. Qual não estava?', answer: '🔥', options: ['🔥', '⭐', '☀️'] },
      { id: 4, type: 'memory', question: 'Lembre: 🚗✈️🚲. Qual era o último?', answer: '🚲', options: ['🚗', '✈️', '🚲'] },
      { id: 5, type: 'memory', question: 'Ordene: 🟥🟦🟡. Qual era o do meio?', answer: '🟦', options: ['🟥', '🟦', '🟡'] },
      { id: 6, type: 'memory', question: 'Sequência: 🔴🔵🔴. Qual cor estava no meio?', answer: '🔵', options: ['🔴', '🔵', '🟢'] },
      { id: 7, type: 'memory', question: 'Itens: 🍕🍔🍟. Qual não era fast food?', answer: '🍕', options: ['🍕', '🍔', '🍟'] },
      { id: 8, type: 'memory', question: 'Lembre: 1, 2, 3. Qual era o segundo?', answer: '2', options: ['1', '2', '3'] },
      { id: 9, type: 'memory', question: 'Ordene: A, B, C. Qual era o primeiro?', answer: 'A', options: ['A', 'B', 'C'] },
      { id: 10, type: 'memory', question: 'Sequência: 🐱🐶🐰. Qual animal era o último?', answer: '🐰', options: ['🐱', '🐶', '🐰'] },
      { id: 11, type: 'memory', question: 'Itens: 🔴🟢🔵. Qual cor estava no início?', answer: '🔴', options: ['🔴', '🟢', '🔵'] },
      { id: 12, type: 'memory', question: 'Lembre: ⭐🌙☀️🌙. Qual era diferente?', answer: '☀️', options: ['☀️', '⭐', '🌙'] },
      { id: 13, type: 'memory', question: 'Ordene: 🚗🚙🚕. Qual era o segundo?', answer: '🚙', options: ['🚗', '🚙', '🚕'] },
      { id: 14, type: 'memory', question: 'Sequência: 🍎🍌🍇🍓. Qual fruit estava no meio?', answer: '🍇', options: ['🍌', '🍇', '🍓'] },
      { id: 15, type: 'memory', question: 'Itens: 📚✏️📏. Qual não era de escritório?', answer: '📏', options: ['📚', '✏️', '📏'] },
      { id: 16, type: 'memory', question: 'Lembre: 🟥🟧🟨. Qual cor estava no meio?', answer: '🟧', options: ['🟥', '🟧', '🟨'] },
      { id: 17, type: 'memory', question: 'Ordene: 🔺🔴🔻. Qual era o primeiro?', answer: '🔺', options: ['🔺', '🔴', '🔻'] },
      { id: 18, type: 'memory', question: 'Sequência: 🐦🦅🦉. Qual ave não voa?', answer: '🦅', options: ['🐦', '🦅', '🦉'] },
      { id: 19, type: 'memory', question: 'Itens: 🏃🏊🚴. Qual era esporte aquático?', answer: '🏊', options: ['🏃', '🏊', '🚴'] },
      { id: 20, type: 'memory', question: 'Lembre: 🌞🌙⭐. Qual aparecia de dia?', answer: '🌞', options: ['🌞', '🌙', '⭐'] },
      { id: 21, type: 'memory', question: 'Ordene: 5, 10, 15. Qual era o maior?', answer: '15', options: ['5', '10', '15'] },
      { id: 22, type: 'memory', question: 'Sequência: 👦👧👨👩. Quem era adulto?', answer: '👨', options: ['👦', '👧', '👨'] },
      { id: 23, type: 'memory', question: 'Itens: 🐕🐈🐦. Qual era ave?', answer: '🐦', options: ['🐕', '🐈', '🐦'] },
      { id: 24, type: 'memory', question: 'Lembre: ♠️♥️♦️♣️. Qual era copas?', answer: '♥️', options: ['♠️', '♥️', '♦️'] },
      { id: 25, type: 'memory', question: 'Ordene: 📱💻🖥️. Qual era maior?', answer: '🖥️', options: ['📱', '💻', '🖥️'] },
      { id: 26, type: 'memory', question: 'Sequência: 🔥💧🌪️. Qual era elemento?', answer: '💧', options: ['🔥', '💧', '🌪️'] },
      { id: 27, type: 'memory', question: 'Itens: 🍫🍭🍪. Qual era biscoito?', answer: '🍪', options: ['🍫', '🍭', '🍪'] },
      { id: 28, type: 'memory', question: 'Lembre: 🎵🎶🎼. Qual tinha notas?', answer: '🎼', options: ['🎵', '🎶', '🎼'] },
      { id: 29, type: 'memory', question: 'Ordene: 100, 50, 25. Qual era maior?', answer: '100', options: ['100', '50', '25'] },
      { id: 30, type: 'memory', question: 'Sequência: 🟫🟪⬛. Qual era mais escuro?', answer: '⬛', options: ['🟫', '🟪', '⬛'] }
    ],
    sequence: [
      { id: 1, type: 'memory', question: 'Lembre-se da sequência: 🔴🔵🟢', answer: '🔴', options: ['🔴', '🟡', '🔵'] },
      { id: 2, type: 'memory', question: 'Continue: ⭐🌙⭐?', answer: '⭐', options: ['⭐', '🌙', '🔆'] },
      { id: 3, type: 'memory', question: 'Qual vem depois: 1, 2, 1, 2, ?', answer: '1', options: ['1', '2', '3'] },
      { id: 4, type: 'memory', question: 'Lembre: A, B, A, ?. Qual letra?', answer: 'A', options: ['A', 'B', 'C'] },
      { id: 5, type: 'memory', question: 'Sequência: 🔺🔴🔺?. O que falta?', answer: '🔴', options: ['🔴', '🔺', '🟢'] },
      { id: 6, type: 'memory', question: 'Continue: 🟥🟧🟥?', answer: '🟧', options: ['🟥', '🟧', '🟨'] },
      { id: 7, type: 'memory', question: 'Qual vem depois: A, AA, AAA, ?', answer: 'AAAA', options: ['AAAA', 'AAA', 'AA'] },
      { id: 8, type: 'memory', question: 'Sequência: ♠️♠️♥️♠️?', answer: '♥️', options: ['♥️', '♠️', '♦️'] },
      { id: 9, type: 'memory', question: 'Continue: 🔴🔴🟢🔴🔴?', answer: '🟢', options: ['🔴', '🟢', '🔵'] },
      { id: 10, type: 'memory', question: 'Lembre: 1, 1, 2, 3, 5, ?', answer: '8', options: ['6', '8', '10'] },
      { id: 11, type: 'memory', question: 'Qual vem depois: ●■●■?', answer: '●', options: ['●', '■', '◆'] },
      { id: 12, type: 'memory', question: 'Sequência: ⬆️➡️⬆️?', answer: '➡️', options: ['⬆️', '➡️', '⬅️'] },
      { id: 13, type: 'memory', question: 'Continue: 🐶🐱🐶?', answer: '🐱', options: ['🐶', '🐱', '🐸'] },
      { id: 14, type: 'memory', question: 'Lembre: █░██░?', answer: '█', options: ['█', '░', '▓'] },
      { id: 15, type: 'memory', question: 'Qual vem depois: 2, 4, 8, 16, ?', answer: '32', options: ['24', '32', '40'] },
      { id: 16, type: 'memory', question: 'Sequência: ☀️☀️🌙☀️☀️?', answer: '🌙', options: ['☀️', '🌙', '⭐'] },
      { id: 17, type: 'memory', question: 'Continue: ▲▼▲▼?', answer: '▲', options: ['▲', '▼', '◆'] },
      { id: 18, type: 'memory', question: 'Lembre: ABCABC?', answer: 'A', options: ['A', 'B', 'C'] },
      { id: 19, type: 'memory', question: 'Qual vem depois: 🔴🔵🔴🔵🔴?', answer: '🔵', options: ['🔴', '🔵', '🟢'] },
      { id: 20, type: 'memory', question: 'Sequência: 101010?', answer: '1', options: ['0', '1', '10'] },
      { id: 21, type: 'memory', question: 'Continue: ★☆★?', answer: '★', options: ['★', '☆', '●'] },
      { id: 22, type: 'memory', question: 'Lembre: ▲▲▼▲▲?', answer: '▼', options: ['▲', '▼', '◆'] },
      { id: 23, type: 'memory', question: 'Qual vem depois: 🟢🔵🟢🔵?', answer: '🟢', options: ['🟢', '🔵', '🔴'] },
      { id: 24, type: 'memory', question: 'Sequência: ABABAB?', answer: 'A', options: ['A', 'B', 'AB'] },
      { id: 25, type: 'memory', question: 'Continue: ♦️♠️♦️♠️?', answer: '♦️', options: ['♦️', '♠️', '♥️'] },
      { id: 26, type: 'memory', question: 'Lembre: 5, 10, 15, 20, ?', answer: '25', options: ['22', '25', '30'] },
      { id: 27, type: 'memory', question: 'Qual vem depois: ▼▽▼▽?', answer: '▼', options: ['▼', '▽', '◆'] },
      { id: 28, type: 'memory', question: 'Sequência: 🟦🟥🟦?', answer: '🟥', options: ['🟦', '🟥', '🟧'] },
      { id: 29, type: 'memory', question: 'Continue: XYXYX?', answer: 'Y', options: ['X', 'Y', 'XY'] },
      { id: 30, type: 'memory', question: 'Lembre: 🔺🔺🔻🔺🔺?', answer: '🔻', options: ['🔺', '🔻', '🔷'] }
    ]
  },
  spatial3d: {
    shapes: [
      { id: 1, type: 'spatial3d', question: 'Quantas faces tem um cubo?', answer: '6', options: ['4', '6', '8'] },
      { id: 2, type: 'spatial3d', question: 'Qual sólido tem 8 vértices?', answer: 'Cubo', options: ['Cubo', 'Esfera', 'Pirâmide'] },
      { id: 3, type: 'spatial3d', question: 'Quantas arestas tem um cubo?', answer: '12', options: ['8', '10', '12'] },
      { id: 4, type: 'spatial3d', question: 'Um dado é um exemplo de qual forma?', answer: 'Cubo', options: ['Cubo', 'Esfera', 'Cone'] },
      { id: 5, type: 'spatial3d', question: 'Quantas faces tem uma pirâmide quadrada?', answer: '5', options: ['4', '5', '6'] },
      { id: 6, type: 'spatial3d', question: 'Um cubo tem quantos vértices?', answer: '8', options: ['6', '8', '12'] },
      { id: 7, type: 'spatial3d', question: 'Uma esfera tem faces?', answer: '0', options: ['0', '1', '2'] },
      { id: 8, type: 'spatial3d', question: 'Qual sólido tem 1 face curva?', answer: 'Cilindro', options: ['Cilindro', 'Cone', 'Esfera'] },
      { id: 9, type: 'spatial3d', question: 'Uma pirâmide triangular tem quantas faces?', answer: '4', options: ['3', '4', '5'] },
      { id: 10, type: 'spatial3d', question: 'Quantas arestas tem um tetraedro?', answer: '6', options: ['4', '6', '8'] },
      { id: 11, type: 'spatial3d', question: 'Um prisma retangular tem 6 faces?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 12, type: 'spatial3d', question: 'Quantas faces quadradas tem um cubo?', answer: '6', options: ['4', '6', '8'] },
      { id: 13, type: 'spatial3d', question: 'Um octaedro tem quantas faces?', answer: '8', options: ['6', '8', '10'] },
      { id: 14, type: 'spatial3d', question: 'Quantos vértices tem uma pirâmide?', answer: '5', options: ['4', '5', '6'] },
      { id: 15, type: 'spatial3d', question: 'Um dodecaedro tem 12 faces?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 16, type: 'spatial3d', question: 'Quantas arestas tem uma pirâmide triangular?', answer: '6', options: ['5', '6', '7'] },
      { id: 17, type: 'spatial3d', question: 'Um icosaedro tem quantas faces?', answer: '20', options: ['18', '20', '22'] },
      { id: 18, type: 'spatial3d', question: 'Qual sólido não tem vértices?', answer: 'Esfera', options: ['Esfera', 'Cubo', 'Pirâmide'] },
      { id: 19, type: 'spatial3d', question: 'Quantos lados tem cada face do cubo?', answer: '4', options: ['3', '4', '5'] },
      { id: 20, type: 'spatial3d', question: 'Um prisma triangular tem quantas faces?', answer: '5', options: ['4', '5', '6'] },
      { id: 21, type: 'spatial3d', question: 'Quantas arestas tem um prisma retangular?', answer: '12', options: ['10', '12', '14'] },
      { id: 22, type: 'spatial3d', question: 'Um cone tem quantas faces?', answer: '2', options: ['1', '2', '3'] },
      { id: 23, type: 'spatial3d', question: 'Quantos vértices tem um dodecaedro?', answer: '20', options: ['18', '20', '22'] },
      { id: 24, type: 'spatial3d', question: 'Uma pirâmide tem quantas faces triangulares?', answer: '4', options: ['3', '4', '5'] },
      { id: 25, type: 'spatial3d', question: 'Qual sólido tem mais faces?', answer: 'Icosaedro', options: ['Cubo', 'Dodecaedro', 'Icosaedro'] },
      { id: 26, type: 'spatial3d', question: 'Quantas faces retangulares tem um cuboide?', answer: '6', options: ['4', '6', '8'] },
      { id: 27, type: 'spatial3d', question: 'Um tetraedro é uma pirâmide?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 28, type: 'spatial3d', question: 'Quantas arestas tem um octaedro?', answer: '12', options: ['10', '12', '14'] },
      { id: 29, type: 'spatial3d', question: 'Um prisma hexagonal tem quantas faces?', answer: '8', options: ['6', '8', '10'] },
      { id: 30, type: 'spatial3d', question: 'Qual forma tem 0 arestas?', answer: 'Esfera', options: ['Esfera', 'Cubo', 'Cone'] }
    ],
    faces: [
      { id: 1, type: 'spatial3d', question: 'Qual forma rola melhor?', answer: 'Esfera', options: ['Cubo', 'Esfera', 'Cuboide'] },
      { id: 2, type: 'spatial3d', question: 'Quantas faces triangulares tem uma pirâmide?', answer: '4', options: ['3', '4', '5'] },
      { id: 3, type: 'spatial3d', question: 'Um tijolo tem formato de?', answer: 'Cuboide', options: ['Cubo', 'Cuboide', 'Pirâmide'] },
      { id: 4, type: 'spatial3d', question: 'Quantos vértices tem uma caixa de sapatos?', answer: '8', options: ['6', '8', '12'] },
      { id: 5, type: 'spatial3d', question: 'Um cone tem quantas faces?', answer: '2', options: ['1', '2', '3'] },
      { id: 6, type: 'spatial3d', question: 'Qual sólido tem 2 faces circulares?', answer: 'Cilindro', options: ['Cilindro', 'Cone', 'Esfera'] },
      { id: 7, type: 'spatial3d', question: 'Quantas faces planas tem uma esfera?', answer: '0', options: ['0', '1', '2'] },
      { id: 8, type: 'spatial3d', question: 'Um prisma triangular tem faces retangulares?', answer: '3', options: ['2', '3', '4'] },
      { id: 9, type: 'spatial3d', question: 'Quantas faces hexagonais tem um prisma hexagonal?', answer: '2', options: ['1', '2', '3'] },
      { id: 10, type: 'spatial3d', question: 'Qual forma tem uma face curva e uma base?', answer: 'Cone', options: ['Cone', 'Cilindro', 'Esfera'] },
      { id: 11, type: 'spatial3d', question: 'Quantas faces pentagonais tem um dodecaedro?', answer: '12', options: ['10', '12', '14'] },
      { id: 12, type: 'spatial3d', question: 'Um cuboide tem faces iguais?', answer: 'Não', options: ['Sim', 'Não', 'Depends'] },
      { id: 13, type: 'spatial3d', question: 'Quantas faces triangulares tem um octaedro?', answer: '8', options: ['6', '8', '10'] },
      { id: 14, type: 'spatial3d', question: 'Qual sólido tem mais faces curvas?', answer: 'Cilindro', options: ['Cone', 'Cilindro', 'Esfera'] },
      { id: 15, type: 'spatial3d', question: 'Quantas faces de um cubo são visíveis?', answer: '3', options: ['1', '3', '6'] },
      { id: 16, type: 'spatial3d', question: 'Um tetraedro tem faces iguais?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 17, type: 'spatial3d', question: 'Quantos lados tem cada face do dodecaedro?', answer: '5', options: ['4', '5', '6'] },
      { id: 18, type: 'spatial3d', question: 'Qual forma não pode rolar?', answer: 'Cubo', options: ['Cubo', 'Esfera', 'Cilindro'] },
      { id: 19, type: 'spatial3d', question: 'Um icosaedro tem faces triangulares?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 20, type: 'spatial3d', question: 'Quantas faces retangulares tem um cubo?', answer: '6', options: ['4', '6', '8'] },
      { id: 21, type: 'spatial3d', question: 'Qual sólido tem 1 vértice?', answer: 'Cone', options: ['Cone', 'Cilindro', 'Esfera'] },
      { id: 22, type: 'spatial3d', question: 'Quantas faces pentagonais tem um dodecaedro?', answer: '12', options: ['10', '12', '14'] },
      { id: 23, type: 'spatial3d', question: 'Um prisma tem faces paralelas?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 24, type: 'spatial3d', question: 'Qual forma tem faces iguais entre si?', answer: 'Poliedro regular', options: ['Poliedro regular', 'Cuboide', 'Prisma'] },
      { id: 25, type: 'spatial3d', question: 'Quantas faces quadrangulares tem um cubo?', answer: '6', options: ['4', '6', '8'] },
      { id: 26, type: 'spatial3d', question: 'Um paralelepípedo é um cuboide?', answer: 'Sim', options: ['Sim', 'Não', 'Depends'] },
      { id: 27, type: 'spatial3d', question: 'Quantas arestas aparecem em um cubo?', answer: '12', options: ['8', '12', '16'] },
      { id: 28, type: 'spatial3d', question: 'Qual sólido tem apenas faces curvas?', answer: 'Esfera', options: ['Esfera', 'Cilindro', 'Toro'] },
      { id: 29, type: 'spatial3d', question: 'Um prisma octogonal tem quantas faces?', answer: '10', options: ['8', '10', '12'] },
      { id: 30, type: 'spatial3d', question: 'Quantas faces triangulares tem uma bipirâmide?', answer: '8', options: ['6', '8', '10'] }
    ]
  },
  flashcards: {
    animals: [
      { id: 1, type: 'flashcard', front: '🐶', back: 'Cachorro', hint: 'Au au!' },
      { id: 2, type: 'flashcard', front: '🐱', back: 'Gato', hint: 'Miau!' },
      { id: 3, type: 'flashcard', front: '🦁', back: 'Leão', hint: 'Rei da selva' },
      { id: 4, type: 'flashcard', front: '🐘', back: 'Elefante', hint: 'Maior animal terrestre' },
      { id: 5, type: 'flashcard', front: '🐼', back: 'Panda', hint: 'Ursinho preto e branco' },
      { id: 6, type: 'flashcard', front: '🐨', back: 'Coala', hint: 'Marsupial da Austrália' },
      { id: 7, type: 'flashcard', front: '🦒', back: 'Girafa', hint: 'Mais alta do mundo' },
      { id: 8, type: 'flashcard', front: '🐧', back: 'Pinguim', hint: 'Não voa, nada bem' },
      { id: 9, type: 'flashcard', front: '🦋', back: 'Borboleta', hint: 'Inseto bonito' },
      { id: 10, type: 'flashcard', front: '🐸', back: 'Sapo', hint: 'Pula e faz "croac"' },
      { id: 11, type: 'flashcard', front: '🦊', back: 'Raposa', hint: 'Astuta e esperta' },
      { id: 12, type: 'flashcard', front: '🐰', back: 'Coelho', hint: 'Saltador rápido' },
      { id: 13, type: 'flashcard', front: '🐻', back: 'Urso', hint: 'Forte e peludo' },
      { id: 14, type: 'flashcard', front: '🦓', back: 'Zebra', hint: 'Listras pretas e brancas' },
      { id: 15, type: 'flashcard', front: '🦒', back: 'Girafa', hint: 'Pescoço longo' },
      { id: 16, type: 'flashcard', front: '🐢', back: 'Tartaruga', hint: 'Lenta com casca' },
      { id: 17, type: 'flashcard', front: '🐍', back: 'Cobra', hint: 'Sem pernas, rasteja' },
      { id: 18, type: 'flashcard', front: '🐬', back: 'Golfinho', hint: 'Inteligente e brincalhão' },
      { id: 19, type: 'flashcard', front: '🦈', back: 'Tubarão', hint: 'Predador dos mares' },
      { id: 20, type: 'flashcard', front: '🐳', back: 'Baleia', hint: 'Maior animal do mundo' },
      { id: 21, type: 'flashcard', front: '🦁', back: 'Leão', hint: 'Rei dos animais' },
      { id: 22, type: 'flashcard', front: '🐯', back: 'Tigre', hint: 'Listrado e felino' },
      { id: 23, type: 'flashcard', front: '🦍', back: 'Gorila', hint: 'Grande e forte' },
      { id: 24, type: 'flashcard', front: '🐒', back: 'Macaco', hint: 'Adora bananas' },
      { id: 25, type: 'flashcard', front: '🦜', back: 'Papagaio', hint: 'Fala e voa' },
      { id: 26, type: 'flashcard', front: '🦉', back: 'Coruja', hint: 'Ave noturna' },
      { id: 27, type: 'flashcard', front: '🐊', back: 'Crocodilo', hint: 'Réptil grande' },
      { id: 28, type: 'flashcard', front: '🦅', back: 'Águia', hint: 'Ave de rapina' },
      { id: 29, type: 'flashcard', front: '🐺', back: 'Lobo', hint: 'Uiva para a lua' },
      { id: 30, type: 'flashcard', front: '🦄', back: 'Unicórnio', hint: 'Criatura mágica' }
    ],
    food: [
      { id: 1, type: 'flashcard', front: '🍎', back: 'Maçã', hint: 'Vermelha e doce' },
      { id: 2, type: 'flashcard', front: '🍌', back: 'Banana', hint: 'Amarela e comprida' },
      { id: 3, type: 'flashcard', front: '🍇', back: 'Uva', hint: 'Pequena e doce' },
      { id: 4, type: 'flashcard', front: '🍊', back: 'Laranja', hint: 'Cite rica em vitamina C' },
      { id: 5, type: 'flashcard', front: '🥕', back: 'Cenoura', hint: 'Começa com C, é raiz' },
      { id: 6, type: 'flashcard', front: '🍕', back: 'Pizza', hint: 'Italianinho' },
      { id: 7, type: 'flashcard', front: '🍦', back: 'Sorvete', hint: 'Gelado e doce' },
      { id: 8, type: 'flashcard', front: '🍔', back: 'Hambúrguer', hint: 'Pão com carne' },
      { id: 9, type: 'flashcard', front: '🍪', back: 'Biscoito', hint: 'Crocante' },
      { id: 10, type: 'flashcard', front: '🎂', back: 'Bolo', hint: 'Festa de aniversário' },
      { id: 11, type: 'flashcard', front: '🥦', back: 'Brócolis', hint: 'Vegetal verdão' },
      { id: 12, type: 'flashcard', front: '🍓', back: 'Morango', hint: 'Vermelho com sementes' },
      { id: 13, type: 'flashcard', front: '🍉', back: 'Melancia', hint: 'Verde por fora, vermelha por dentro' },
      { id: 14, type: 'flashcard', front: '🍌', back: 'Banana', hint: 'Fruta alongada' },
      { id: 15, type: 'flashcard', front: '🍒', back: 'Cereja', hint: 'Vermelha com cabelo' },
      { id: 16, type: 'flashcard', front: '🍍', back: 'Abacaxi', hint: 'Espinhudo por fora' },
      { id: 17, type: 'flashcard', front: '🥝', back: 'Kiwi', hint: 'Verde por dentro' },
      { id: 18, type: 'flashcard', front: '🍩', back: 'Donut', hint: 'Rosquinha doce' },
      { id: 19, type: 'flashcard', front: '🍟', back: 'Batata frita', hint: 'Pedaços de batata crocantes' },
      { id: 20, type: 'flashcard', front: '🌮', back: 'Taco', hint: 'Comida mexicana' },
      { id: 21, type: 'flashcard', front: '🥗', back: 'Salada', hint: 'Folhas verdes' },
      { id: 22, type: 'flashcard', front: '🍝', back: 'Macarrão', hint: 'Massa italiana' },
      { id: 23, type: 'flashcard', front: '🍣', back: 'Sushi', hint: 'Peixe com arroz' },
      { id: 24, type: 'flashcard', front: '🍦', back: 'Sorvete', hint: 'Gelado e doce' },
      { id: 25, type: 'flashcard', front: '🥐', back: 'Croissant', hint: 'Pão francês' },
      { id: 26, type: 'flashcard', front: '🧁', back: 'Cupcake', hint: 'Bolo pequeno' },
      { id: 27, type: 'flashcard', front: '🍤', back: 'Tempurá', hint: 'Legumes fritos' },
      { id: 28, type: 'flashcard', front: '🥞', back: 'Panqueca', hint: 'Massa mole frita' },
      { id: 29, type: 'flashcard', front: '🌭', back: 'Hot dog', hint: 'Pão com salsicha' },
      { id: 30, type: 'flashcard', front: '🍖', back: 'Churrasco', hint: 'Carne na brasa' }
    ],
    colors: [
      { id: 1, type: 'flashcard', front: '🔴', back: 'Vermelho', hint: 'Cor do sangue' },
      { id: 2, type: 'flashcard', front: '🔵', back: 'Azul', hint: 'Cor do céu' },
      { id: 3, type: 'flashcard', front: '🟢', back: 'Verde', hint: 'Cor da grama' },
      { id: 4, type: 'flashcard', front: '🟡', back: 'Amarelo', hint: 'Cor do sol' },
      { id: 5, type: 'flashcard', front: '🟣', back: 'Roxo', hint: 'Cor da violeta' },
      { id: 6, type: 'flashcard', front: '🟠', back: 'Laranja', hint: 'Mistura de vermelho e amarelo' },
      { id: 7, type: 'flashcard', front: '⚫', back: 'Preto', hint: 'Cor escura' },
      { id: 8, type: 'flashcard', front: '⚪', back: 'Branco', hint: 'Cor clara' },
      { id: 9, type: 'flashcard', front: '🩷', back: 'Rosa', hint: 'Cor de amor' },
      { id: 10, type: 'flashcard', front: '🩵', back: 'Azul claro', hint: 'Cor da água' },
      { id: 11, type: 'flashcard', front: '🟤', back: 'Marrom', hint: 'Cor da terra' },
      { id: 12, type: 'flashcard', front: '🩶', back: 'Cinza', hint: 'Cor entre preto e branco' },
      { id: 13, type: 'flashcard', front: '💚', back: 'Verde claro', hint: 'Cor de folhas novas' },
      { id: 14, type: 'flashcard', front: '💛', back: 'Amarelo claro', hint: 'Cor de luz' },
      { id: 15, type: 'flashcard', front: '💜', back: 'Roxo escuro', hint: 'Cor deuva' },
      { id: 16, type: 'flashcard', front: '❤️', back: 'Vermelho vivo', hint: 'Cor do coração' },
      { id: 17, type: 'flashcard', front: '💙', back: 'Azul marinho', hint: 'Cor do oceano' },
      { id: 18, type: 'flashcard', front: '🧡', back: 'Laranja vivo', hint: 'Cor do pôr do sol' },
      { id: 19, type: 'flashcard', front: '💗', back: 'Rosa choque', hint: 'Cor viva' },
      { id: 20, type: 'flashcard', front: '🖤', back: 'Preto profundo', hint: 'Cor da noite' },
      { id: 21, type: 'flashcard', front: '💖', back: 'Rosa brilhante', hint: 'Cor sparkle' },
      { id: 22, type: 'flashcard', front: '🟦', back: 'Azul royal', hint: 'Cor de uniforme' },
      { id: 23, type: 'flashcard', front: '💝', back: 'Coração rosa', hint: 'Presente de amor' },
      { id: 24, type: 'flashcard', front: '🟫', back: 'Castanho', hint: 'Cor de cabelo' },
      { id: 25, type: 'flashcard', front: '💮', back: 'Flor branca', hint: 'Pura e branca' },
      { id: 26, type: 'flashcard', front: '🌸', back: 'Sakura', hint: 'Flor de cerejeira' },
      { id: 27, type: 'flashcard', front: '🌺', back: 'Hibisco', hint: 'Flor tropical' },
      { id: 28, type: 'flashcard', front: '💐', back: 'Buquê', hint: ' Flores juntas' },
      { id: 29, type: 'flashcard', front: '🎨', back: 'Paleta', hint: 'Cores mistas' },
      { id: 30, type: 'flashcard', front: '🌈', back: 'Arco-íris', hint: 'Todas as cores' }
    ],
    numbers: [
      { id: 1, type: 'flashcard', front: '1️⃣', back: 'Um', hint: 'Primeiro número' },
      { id: 2, type: 'flashcard', front: '2️⃣', back: 'Dois', hint: 'Par' },
      { id: 3, type: 'flashcard', front: '3️⃣', back: 'Três', hint: 'Ímpar' },
      { id: 4, type: 'flashcard', front: '4️⃣', back: 'Quatro', hint: 'Número de pernas de uma mesa' },
      { id: 5, type: 'flashcard', front: '5️⃣', back: 'Cinco', hint: 'Número de dedos na mão' },
      { id: 6, type: 'flashcard', front: '6️⃣', back: 'Seis', hint: 'Meia-dúzia' },
      { id: 7, type: 'flashcard', front: '7️⃣', back: 'Sete', hint: 'Dias da semana' },
      { id: 8, type: 'flashcard', front: '8️⃣', back: 'Oito', hint: 'Dois pares' },
      { id: 9, type: 'flashcard', front: '9️⃣', back: 'Nove', hint: 'Último número de 1 dígito' },
      { id: 10, type: 'flashcard', front: '🔟', back: 'Dez', hint: 'Primeiro número de 2 dígitos' },
      { id: 11, type: 'flashcard', front: '1️⃣1️⃣', back: 'Onze', hint: '10 + 1' },
      { id: 12, type: 'flashcard', front: '1️⃣2️⃣', back: 'Doze', hint: 'Meia-dúzia dupla' },
      { id: 13, type: 'flashcard', front: '1️⃣3️⃣', back: 'Treze', hint: '10 + 3' },
      { id: 14, type: 'flashcard', front: '1️⃣4️⃣', back: 'Quatorze', hint: '10 + 4' },
      { id: 15, type: 'flashcard', front: '1️⃣5️⃣', back: 'Quinze', hint: 'Meia-dúzia e meia' },
      { id: 16, type: 'flashcard', front: '1️⃣6️⃣', back: 'Dezesseis', hint: '10 + 6' },
      { id: 17, type: 'flashcard', front: '1️⃣7️⃣', back: 'Dezessete', hint: '10 + 7' },
      { id: 18, type: 'flashcard', front: '1️⃣8️⃣', back: 'Dezoito', hint: '10 + 8' },
      { id: 19, type: 'flashcard', front: '1️⃣9️⃣', back: 'Dezenove', hint: '10 + 9' },
      { id: 20, type: 'flashcard', front: '2️⃣0️⃣', back: 'Vinte', hint: '2 × 10' },
      { id: 21, type: 'flashcard', front: '2️⃣1️⃣', back: 'Vinte e um', hint: '20 + 1' },
      { id: 22, type: 'flashcard', front: '2️⃣2️⃣', back: 'Vinte e dois', hint: 'Dois patos' },
      { id: 23, type: 'flashcard', front: '2️⃣3️⃣', back: 'Vinte e três', hint: '20 + 3' },
      { id: 24, type: 'flashcard', front: '2️⃣4️⃣', back: 'Vinte e quatro', hint: '2 × 12' },
      { id: 25, type: 'flashcard', front: '2️⃣5️⃣', back: 'Vinte e cinco', hint: '5 × 5' },
      { id: 26, type: 'flashcard', front: '2️⃣6️⃣', back: 'Vinte e seis', hint: '20 + 6' },
      { id: 27, type: 'flashcard', front: '2️⃣7️⃣', back: 'Vinte e sete', hint: '3 × 9' },
      { id: 28, type: 'flashcard', front: '2️⃣8️⃣', back: 'Vinte e oito', hint: '4 × 7' },
      { id: 29, type: 'flashcard', front: '2️⃣9️⃣', back: 'Vinte e nove', hint: '20 + 9' },
      { id: 30, type: 'flashcard', front: '3️⃣0️⃣', back: 'Trinta', hint: '3 × 10' }
    ],
    shapes: [
      { id: 1, type: 'flashcard', front: '🔴', back: 'Círculo', hint: 'Redondo sem ponta' },
      { id: 2, type: 'flashcard', front: '🟥', back: 'Quadrado', hint: '4 lados iguais' },
      { id: 3, type: 'flashcard', front: '🔺', back: 'Triângulo', hint: '3 lados' },
      { id: 4, type: 'flashcard', front: '⬜', back: 'Retângulo', hint: '4 lados, 2 diferentes' },
      { id: 5, type: 'flashcard', front: '⭐', back: 'Estrela', hint: 'Tem pontas' },
      { id: 6, type: 'flashcard', front: '💠', back: 'Losango', hint: ' quadrado torto' },
      { id: 7, type: 'flashcard', front: '⬡', back: 'Hexágono', hint: '6 lados' },
      { id: 8, type: 'flashcard', front: '⬠', back: 'Pentágono', hint: '5 lados' },
      { id: 9, type: 'flashcard', front: '❤️', back: 'Coração', hint: 'Símbolo de amor' },
      { id: 10, type: 'flashcard', front: '🔷', back: 'Diamante', hint: 'Joia brilhante' },
      { id: 11, type: 'flashcard', front: '🔶', back: 'Losango largo', hint: 'Diamante torto' },
      { id: 12, type: 'flashcard', front: '🔺', back: 'Triângulo', hint: '3 lados' },
      { id: 13, type: 'flashcard', front: '🔻', back: 'Triângulo invertido', hint: 'Ponta para baixo' },
      { id: 14, type: 'flashcard', front: '🟢', back: 'Círculo', hint: 'Redondo' },
      { id: 15, type: 'flashcard', front: '🟧', back: 'Retângulo', hint: 'Lado maior que outro' },
      { id: 16, type: 'flashcard', front: '⬛', back: 'Quadrado', hint: '4 lados iguais' },
      { id: 17, type: 'flashcard', front: '🔘', back: 'Círculo vazio', hint: 'Borda circular' },
      { id: 18, type: 'flashcard', front: '🔲', back: 'Quadrado vazio', hint: 'Borda quadrada' },
      { id: 19, type: 'flashcard', front: '🪩', back: 'Bola de discoteca', hint: 'Formato de esfera' },
      { id: 20, type: 'flashcard', front: '🔳', back: 'Quadrado com borda', hint: 'Contorno branco' },
      { id: 21, type: 'flashcard', front: '🔈', back: 'Quadrado pequeno', hint: 'Tamanho mini' },
      { id: 22, type: 'flashcard', front: '🟣', back: 'Círculo roxo', hint: 'Cor roxa' },
      { id: 23, type: 'flashcard', front: '◼️', back: 'Quadrado preto', hint: 'Cor escura' },
      { id: 24, type: 'flashcard', front: '◻️', back: 'Quadrado branco', hint: 'Cor clara' },
      { id: 25, type: 'flashcard', front: '⬭', back: 'Octógono', hint: '8 lados' },
      { id: 26, type: 'flashcard', front: '🔁', back: 'Círculo com seta', hint: 'Ciclo' },
      { id: 27, type: 'flashcard', front: '🛡️', back: 'Escudo', hint: 'Formato de Proteção' },
      { id: 28, type: 'flashcard', front: '🎯', back: 'Alvo', hint: 'Círculos concêntricos' },
      { id: 29, type: 'flashcard', front: '💎', back: 'Gema', hint: 'Joia preciosa' },
      { id: 30, type: 'flashcard', front: '🪜', back: 'Escada', hint: 'Degraus' }
    ]
  },
  quiz: {
    science: [
      { id: 1, type: 'quiz', question: 'O que as plantas precisam para fazer fotossíntese?', options: ['Sol', 'Pedra', 'Fogo'], answer: 'Sol' },
      { id: 2, type: 'quiz', question: 'Quantos dias tem uma semana?', options: ['5', '7', '10'], answer: '7' },
      { id: 3, type: 'quiz', question: 'Qual animal é mamífero?', options: ['Gato', 'Galinha', 'Peixe'], answer: 'Gato' },
      { id: 4, type: 'quiz', question: 'A água vira gelo quando?', options: ['Esfria muito', 'Ferve', 'Vira vapor'], answer: 'Esfria muito' },
      { id: 5, type: 'quiz', question: 'Qual planeta é o maior?', options: ['Terra', 'Júpiter', 'Marte'], answer: 'Júpiter' },
      { id: 6, type: 'quiz', question: 'O que sai do Sol?', options: ['Fogo', 'Água', 'Terra'], answer: 'Fogo' },
      { id: 7, type: 'quiz', question: 'Quantas pernas tem uma aranha?', options: ['6', '8', '10'], answer: '8' },
      { id: 8, type: 'quiz', question: 'O que acontece com a água quando ferve?', options: ['Vira gelo', 'Vira vapor', 'Some'], answer: 'Vira vapor' },
      { id: 9, type: 'quiz', question: 'Qual parte da planta absorve água?', options: ['Raiz', 'Folha', 'Flor'], answer: 'Raiz' },
      { id: 10, type: 'quiz', question: 'O arco-íris tem quantas cores?', options: ['5', '7', '10'], answer: '7' },
      { id: 11, type: 'quiz', question: 'Qual é o planeta mais próximo do Sol?', options: ['Vênus', 'Mercúrio', 'Marte'], answer: 'Mercúrio' },
      { id: 12, type: 'quiz', question: 'O que os insetos têm no corpo?', options: ['Escamas', 'Penas', 'Exoesqueleto'], answer: 'Exoesqueleto' },
      { id: 13, type: 'quiz', question: 'Qual动物的 sangue é azul?', options: ['Lagosta', 'Cachorro', 'Gato'], answer: 'Lagosta' },
      { id: 14, type: 'quiz', question: 'A Terra gira ao redor de?', options: ['Sol', 'Lua', 'Marte'], answer: 'Sol' },
      { id: 15, type: 'quiz', question: 'Qual é o menor planeta do sistema solar?', options: ['Mercúrio', 'Marte', 'Plutão'], answer: 'Mercúrio' },
      { id: 16, type: 'quiz', question: 'O que é a fotossíntese?', options: ['Respirar', 'Fazer comida com luz', 'Dormir'], answer: 'Fazer comida com luz' },
      { id: 17, type: 'quiz', question: 'Quantas patas tem um caranguejo?', options: ['6', '8', '10'], answer: '10' },
      { id: 18, type: 'quiz', question: 'O que acontece com as folhas no outono?', options: ['Crescem', 'Caem', 'Mudam de cor'], answer: 'Caem' },
      { id: 19, type: 'quiz', question: 'Qual é o planeta vermelho?', options: ['Júpiter', 'Marte', 'Saturno'], answer: 'Marte' },
      { id: 20, type: 'quiz', question: 'Os peixes respiram com?', options: ['Pulmões', 'Branquias', 'Pele'], answer: 'Branquias' },
      { id: 21, type: 'quiz', question: 'Qual objeto reflete a luz da Lua?', options: ['Espelho', 'Lua', 'Sol'], answer: 'Lua' },
      { id: 22, type: 'quiz', question: 'O que causa o dia e a noite?', options: ['Sol gira', 'Terra gira', 'Lua'], answer: 'Terra gira' },
      { id: 23, type: 'quiz', question: 'Qual mamífero voa?', options: ['Morcego', 'Pássaro', 'Esquilo'], answer: 'Morcego' },
      { id: 24, type: 'quiz', question: 'A Lua é um?', options: ['Planeta', 'Satélite', 'Estrela'], answer: 'Satélite' },
      { id: 25, type: 'quiz', question: 'Qual invertebrado tem muitos pés?', options: ['Borboleta', 'Minhoca', 'Centopeia'], answer: 'Centopeia' },
      { id: 26, type: 'quiz', question: 'O que as abelhas fazem?', options: ['Mel', 'Seda', 'Lã'], answer: 'Mel' },
      { id: 27, type: 'quiz', question: 'Qual planeta tem anéis?', options: ['Terra', 'Júpiter', 'Saturno'], answer: 'Saturno' },
      { id: 28, type: 'quiz', question: 'O trovão vem junto com?', options: ['Chuva', 'Relâmpago', 'Vento'], answer: 'Relâmpago' },
      { id: 29, type: 'quiz', question: 'As roupas secam novarajo porque a água?', options: ['Congela', 'Evapora', 'Gela'], answer: 'Evapora' },
      { id: 30, type: 'quiz', question: 'Qual animal é réptil?', options: ['Cobra', 'Cachorro', 'Pássaro'], answer: 'Cobra' }
    ],
    geography: [
      { id: 1, type: 'quiz', question: 'Qual é o maior oceano?', options: ['Atlântico', 'Pacífico', 'Índico'], answer: 'Pacífico' },
      { id: 2, type: 'quiz', question: 'O Brasil fica em qual continente?', options: ['América do Sul', 'Europa', 'África'], answer: 'América do Sul' },
      { id: 3, type: 'quiz', question: 'Qual é a capital do Brasil?', options: ['Rio', 'São Paulo', 'Brasília'], answer: 'Brasília' },
      { id: 4, type: 'quiz', question: 'Qual país tem a maior população?', options: ['EUA', 'China', 'Índia'], answer: 'Índia' },
      { id: 5, type: 'quiz', question: 'Qual é o rio mais longo do mundo?', options: ['Amazonas', 'Nilo', 'Mississippi'], answer: 'Amazonas' },
      { id: 6, type: 'quiz', question: 'Qual é o menor continente?', options: ['Europa', 'Oceania', 'Antártida'], answer: 'Oceania' },
      { id: 7, type: 'quiz', question: 'Qual país tem formato de bota?', options: ['Espanha', 'Itália', 'Grécia'], answer: 'Itália' },
      { id: 8, type: 'quiz', question: 'As montanhas mais altas do mundo se chamam?', options: ['Alpes', 'Himalaias', 'Andes'], answer: 'Himalaias' },
      { id: 9, type: 'quiz', question: 'Qual é o maior deserto do mundo?', options: ['Saara', 'Gobi', 'Antártida'], answer: 'Antártida' },
      { id: 10, type: 'quiz', question: 'Quantos continentes existem?', options: ['5', '6', '7'], answer: '6' },
      { id: 11, type: 'quiz', question: 'Qual é a capital da França?', options: ['Londres', 'Paris', 'Berlim'], answer: 'Paris' },
      { id: 12, type: 'quiz', question: 'O Brasil faz fronteira com quantos países?', options: ['8', '10', '12'], answer: '10' },
      { id: 13, type: 'quiz', question: 'Qual oceano banha o Brasil?', options: ['Pacífico', 'Atlântico', 'Índico'], answer: 'Atlântico' },
      { id: 14, type: 'quiz', question: 'Qual é a maior cidade do mundo?', options: ['Nova York', 'Tóquio', 'São Paulo'], answer: 'Tóquio' },
      { id: 15, type: 'quiz', question: 'A Amazônia está em que país?', options: ['Colombia', 'Brasil', 'Peru'], answer: 'Brasil' },
      { id: 16, type: 'quiz', question: 'Qual país é conhecido como Terra do Sol Nascente?', options: ['China', 'Japão', 'Coreia'], answer: 'Japão' },
      { id: 17, type: 'quiz', question: 'O Monte Everest fica em que montanha?', options: ['Alpes', 'Andes', 'Himalaias'], answer: 'Himalaias' },
      { id: 18, type: 'quiz', question: 'Qual é o menor país do mundo?', options: ['Mônaco', 'Vaticano', 'San Marino'], answer: 'Vaticano' },
      { id: 19, type: 'quiz', question: 'A Torre Eiffel fica em?', options: ['Londres', 'Paris', 'Roma'], answer: 'Paris' },
      { id: 20, type: 'quiz', question: 'Qual é o lago mais profundo do mundo?', options: ['Taiti', 'Baikal', 'Michigan'], answer: 'Baikal' },
      { id: 21, type: 'quiz', question: 'O Brasil é o maior país da?', options: ['América Latina', 'Europa', 'Ásia'], answer: 'América Latina' },
      { id: 22, type: 'quiz', question: 'Qual país tem formato de mapa?', options: ['Itália', 'Brasil', 'Austrália'], answer: 'Brasil' },
      { id: 23, type: 'quiz', question: 'O Machu Picchu fica em?', options: ['México', 'Peru', 'Chile'], answer: 'Peru' },
      { id: 24, type: 'quiz', question: 'Qual é a capital da Argentina?', options: ['Santiago', 'Buenos Aires', 'Montevidéu'], answer: 'Buenos Aires' },
      { id: 25, type: 'quiz', question: 'A Grande Barreira de Coral está na?', options: ['Brasil', 'Austrália', 'Índia'], answer: 'Austrália' },
      { id: 26, type: 'quiz', question: 'Qual país tem a maior floresta tropical?', options: ['Congo', 'Brasil', 'Indonésia'], answer: 'Brasil' },
      { id: 27, type: 'quiz', question: 'O Pão de Açúcar fica no?', options: ['Rio de Janeiro', 'São Paulo', 'Brasília'], answer: 'Rio de Janeiro' },
      { id: 28, type: 'quiz', question: 'Qual é a capital dos EUA?', options: ['Nova York', 'Washington', 'Los Angeles'], answer: 'Washington' },
      { id: 29, type: 'quiz', question: 'O Coliseu fica em?', options: ['Grécia', 'Itália', 'Espanha'], answer: 'Itália' },
      { id: 30, type: 'quiz', question: 'Qual país é feito de ilhas?', options: ['Japão', 'Espanha', 'França'], answer: 'Japão' }
    ],
    history: [
      { id: 1, type: 'quiz', question: 'Quem descobriu o Brasil?', options: ['Pedro Álvares Cabral', 'Cristóvão Colombo', 'Américo Vespúcio'], answer: 'Pedro Álvares Cabral' },
      { id: 2, type: 'quiz', question: 'A Primeira Guerra Mundial começou em?', options: ['1914', '1918', '1920'], answer: '1914' },
      { id: 3, type: 'quiz', question: 'Quem foi o primeiro homem na Lua?', options: ['Buzz Aldrin', 'Neil Armstrong', 'Yuri Gagarin'], answer: 'Neil Armstrong' },
      { id: 4, type: 'quiz', question: 'Qual império construiu as pirâmides?', options: ['Grego', 'Egípcio', 'Romano'], answer: 'Egípcio' },
      { id: 5, type: 'quiz', question: 'A Grande Muralha foi construída em?', options: ['China', 'Japão', 'Índia'], answer: 'China' },
      { id: 6, type: 'quiz', question: 'Quem pintou a Mona Lisa?', options: ['Michelangelo', 'Leonardo da Vinci', 'Raphael'], answer: 'Leonardo da Vinci' },
      { id: 7, type: 'quiz', question: 'A Revolução Francesa aconteceu em?', options: ['1776', '1789', '1800'], answer: '1789' },
      { id: 8, type: 'quiz', question: 'Em que ano terminou a Segunda Guerra?', options: ['1943', '1945', '1947'], answer: '1945' },
      { id: 9, type: 'quiz', question: 'Quem foi o primeiro presidente do Brasil?', options: ['Getúlio Vargas', 'Deodoro da Fonseca', 'Juscelino Kubitschek'], answer: 'Deodoro da Fonseca' },
      { id: 10, type: 'quiz', question: 'A Torre Eiffel foi construída em?', options: ['1885', '1889', '1895'], answer: '1889' },
      { id: 11, type: 'quiz', question: 'Em que ano o homem pisou na Lua?', options: ['1965', '1969', '1972'], answer: '1969' },
      { id: 12, type: 'quiz', question: 'Quem escreveu a Constituição Brasileira?', options: ['Dom Pedro I', 'Assembleia Constituinte', 'Senado'], answer: 'Assembleia Constituinte' },
      { id: 13, type: 'quiz', question: 'A Independência do Brasil foi em?', options: ['1815', '1822', '1824'], answer: '1822' },
      { id: 14, type: 'quiz', question: 'Qual civilização usava escrita hieroglífica?', options: ['Romana', 'Grega', 'Egípcia'], answer: 'Egípcia' },
      { id: 15, type: 'quiz', question: 'O feudalismo era característico de?', options: ['Idade Moderna', 'Idade Média', 'Idade Antiga'], answer: 'Idade Média' },
      { id: 16, type: 'quiz', question: 'Quem foram os primitive humanos?', options: ['Homo sapiens', 'Neandertais', 'Ambos'], answer: 'Ambos' },
      { id: 17, type: 'quiz', question: 'A Primeira República Brasileira durou de?', options: ['1889-1930', '1822-1889', '1930-1945'], answer: '1889-1930' },
      { id: 18, type: 'quiz', question: 'As Cruzadas aconteceram na?', options: ['Idade Média', 'Idade Antiga', 'Idade Moderna'], answer: 'Idade Média' },
      { id: 19, type: 'quiz', question: 'O Renascimento foi um movimento?', options: ['Artístico', 'Religioso', 'Militar'], answer: 'Artístico' },
      { id: 20, type: 'quiz', question: 'A queda da muralha de Berlim foi em?', options: ['1985', '1989', '1991'], answer: '1989' },
      { id: 21, type: 'quiz', question: 'Qual invento mudou a comunicação?', options: ['Rádio', 'Imprensa', 'Televisão'], answer: 'Imprensa' },
      { id: 22, type: 'quiz', question: 'A era dos dinossauros foi no período?', options: ['Paleozoico', 'Mesozoico', 'Cenozoico'], answer: 'Mesozoico' },
      { id: 23, type: 'quiz', question: 'Quem inventou a lâmpada elétrica?', options: ['Edison', 'Tesla', 'Graham Bell'], answer: 'Edison' },
      { id: 24, type: 'quiz', question: 'A Revolução Industrial começou na?', options: ['França', 'Inglaterra', 'Alemanha'], answer: 'Inglaterra' },
      { id: 25, type: 'quiz', question: 'O Brasil foi colonizado por?', options: ['Ingleses', 'Portugueses', 'Espanhois'], answer: 'Portugueses' },
      { id: 26, type: 'quiz', question: 'A descoberta do fogo foi primitive?', options: ['Há milhões de anos', 'Há poucos séculos', 'Há mil anos'], answer: 'Há milhões de anos' },
      { id: 27, type: 'quiz', question: 'Qual navegador circumnavegou a Terra?', options: ['Vasco da Gama', 'Cristóvão Colombo', 'Fernão de Magalhães'], answer: 'Fernão de Magalhães' },
      { id: 28, type: 'quiz', question: 'O Iluminismo foi movimento cultural do?', options: ['Século XVII', 'Século XVIII', 'Século XIX'], answer: 'Século XVIII' },
      { id: 29, type: 'quiz', question: 'A Segunda Guerra envolveu quantos países?', options: ['Muitos', 'Poucos', 'Nenhum'], answer: 'Muitos' },
      { id: 30, type: 'quiz', question: 'Quem aboliu a escravidão no Brasil?', options: ['Dom Pedro I', 'Dom Pedro II', 'Princesa Isabel'], answer: 'Princesa Isabel' }
    ]
  },
  imageLogic: {
    animals: [
      { 
        id: 1, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'gato-grande', svg: imageAssets.logic.complete['gato-grande'], label: 'gato grande' },
          { id: 'gato-pequeno', svg: imageAssets.logic.complete['gato-pequeno'], label: 'gato pequeno' },
          { id: 'cachorro-grande', svg: imageAssets.logic.complete['cachorro-grande'], label: 'cachorro grande' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'cachorro-pequeno',
        options: [
          { id: 'casa', svg: imageAssets.logic.complete['casa'], label: 'casa' },
          { id: 'maca', svg: imageAssets.logic.complete['maca'], label: 'maçã' },
          { id: 'cachorro-pequeno', svg: imageAssets.logic.complete['cachorro-pequeno'], label: 'cachorro pequeno' },
          { id: 'bola', svg: imageAssets.logic.complete['bola'], label: 'bola' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: Animal grande → Animal pequeno → Animal grande → ? (pequeno)'
      },
      { 
        id: 2, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'elefante-pequeno', svg: imageAssets.logic.complete['elefante-pequeno'], label: 'elefante pequeno' },
          { id: 'elefante-grande', svg: imageAssets.logic.complete['elefante-grande'], label: 'elefante grande' },
          { id: 'leao-pequeno', svg: imageAssets.logic.complete['leao-pequeno'], label: 'leão pequeno' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'leao-grande',
        options: [
          { id: 'leao-grande', svg: imageAssets.logic.complete['leao-grande'], label: 'leão grande' },
          { id: 'peixe', svg: imageAssets.logic.complete['peixe'], label: 'peixe' },
          { id: 'passaro', svg: imageAssets.logic.complete['passaro'], label: 'pássaro' },
          { id: 'sol', svg: imageAssets.logic.complete['sol'], label: 'sol' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: pequeno → grande → pequeno → ? (grande)'
      },
      { 
        id: 3, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'cao-amarelo', svg: imageAssets.logic.complete['cao-amarelo'], label: 'cão amarelo' },
          { id: 'cao-azul', svg: imageAssets.logic.complete['cao-azul'], label: 'cão azul' },
          { id: 'gato-amarelo', svg: imageAssets.logic.complete['gato-amarelo'], label: 'gato amarelo' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'gato-azul',
        options: [
          { id: 'gato-azul', svg: imageAssets.logic.complete['gato-azul'], label: 'gato azul' },
          { id: 'peixe-verde', svg: imageAssets.logic.complete['peixe-verde'], label: 'peixe verde' },
          { id: 'pato', svg: imageAssets.logic.complete['pato'], label: 'pato' },
          { id: 'estrela', svg: imageAssets.logic.complete['estrela'], label: 'estrela' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: Cão amarelo → Cão azul → Gato amarelo → ? (gato azul)'
      },
      { 
        id: 4, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'peixe-grande', svg: imageAssets.logic.complete['peixe-grande'], label: 'peixe grande' },
          { id: 'peixe-pequeno', svg: imageAssets.logic.complete['peixe-pequeno'], label: 'peixe pequeno' },
          { id: 'passaro-grande', svg: imageAssets.logic.complete['passaro-grande'], label: 'pássaro grande' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'passaro-pequeno',
        options: [
          { id: 'passaro-pequeno', svg: imageAssets.logic.complete['passaro-pequeno'], label: 'pássaro pequeno' },
          { id: 'morango', svg: imageAssets.logic.complete['morango'], label: 'morango' },
          { id: 'arvore', svg: imageAssets.logic.complete['arvore'], label: 'árvore' },
          { id: 'carro', svg: imageAssets.logic.complete['carro'], label: 'carro' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: grande → pequeno → grande → ? (pequeno)'
      },
      { 
        id: 4, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'cao-amarelo', svg: imageAssets.logic.complete['cao-amarelo'], label: 'cachorro amarelo' },
          { id: 'cao-azul', svg: imageAssets.logic.complete['cao-azul'], label: 'cachorro azul' },
          { id: 'gato-amarelo', svg: imageAssets.logic.complete['gato-amarelo'], label: 'gato amarelo' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'gato-azul',
        options: [
          { id: 'gato-azul', svg: imageAssets.logic.complete['gato-azul'], label: 'gato azul' },
          { id: 'estrela', svg: imageAssets.logic.complete['estrela'], label: 'estrela' },
          { id: 'pato', svg: imageAssets.logic.complete['pato'], label: 'pato' },
          { id: 'sol', svg: imageAssets.logic.complete['sol'], label: 'sol' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: cor-amarelo + animal → cor-azul + animal → ?'
      },
      { 
        id: 5, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'peixe-verde', svg: imageAssets.logic.complete['peixe-verde'], label: 'peixe verde' },
          { id: 'pato', svg: imageAssets.logic.complete['pato'], label: 'pato' },
          { id: 'peixe-verde', svg: imageAssets.logic.complete['peixe-verde'], label: 'peixe verde' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'pato',
        options: [
          { id: 'pato', svg: imageAssets.logic.complete['pato'], label: 'pato' },
          { id: 'estrela', svg: imageAssets.logic.complete['estrela'], label: 'estrela' },
          { id: 'sol', svg: imageAssets.logic.complete['sol'], label: 'sol' },
          { id: 'carro', svg: imageAssets.logic.complete['carro'], label: 'carro' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: peixe → pato → peixe → ? (pato)'
      },
      { 
        id: 6, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'peixe-grande', svg: imageAssets.logic.complete['peixe-grande'], label: 'peixe grande' },
          { id: 'peixe-pequeno', svg: imageAssets.logic.complete['peixe-pequeno'], label: 'peixe pequeno' },
          { id: 'passaro-grande', svg: imageAssets.logic.complete['passaro-grande'], label: 'pássaro grande' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'passaro-pequeno',
        options: [
          { id: 'passaro-pequeno', svg: imageAssets.logic.complete['passaro-pequeno'], label: 'pássaro pequeno' },
          { id: 'morango', svg: imageAssets.logic.complete['morango'], label: 'morango' },
          { id: 'arvore', svg: imageAssets.logic.complete['arvore'], label: 'árvore' },
          { id: 'carro', svg: imageAssets.logic.complete['carro'], label: 'carro' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: animal aquático grande → pequeno → animal voador grande → ?'
      },
      { 
        id: 7, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'gato-grande', svg: imageAssets.logic.complete['gato-grande'], label: 'gato grande' },
          { id: 'gato-grande', svg: imageAssets.logic.complete['gato-grande'], label: 'gato grande' },
          { id: 'cachorro-grande', svg: imageAssets.logic.complete['cachorro-grande'], label: 'cachorro grande' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'cachorro-grande',
        options: [
          { id: 'cachorro-grande', svg: imageAssets.logic.complete['cachorro-grande'], label: 'cachorro grande' },
          { id: 'bola', svg: imageAssets.logic.complete['bola'], label: 'bola' },
          { id: 'maca', svg: imageAssets.logic.complete['maca'], label: 'maçã' },
          { id: 'casa', svg: imageAssets.logic.complete['casa'], label: 'casa' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: repeat gato → repeat cachorro → ?'
      },
      { 
        id: 8, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'elefante-grande', svg: imageAssets.logic.complete['elefante-grande'], label: 'elefante grande' },
          { id: 'leao-pequeno', svg: imageAssets.logic.complete['leao-pequeno'], label: 'leão pequeno' },
          { id: 'elefante-grande', svg: imageAssets.logic.complete['elefante-grande'], label: 'elefante grande' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'leao-pequeno',
        options: [
          { id: 'leao-pequeno', svg: imageAssets.logic.complete['leao-pequeno'], label: 'leão pequeno' },
          { id: 'morango', svg: imageAssets.logic.complete['morango'], label: 'morango' },
          { id: 'arvore', svg: imageAssets.logic.complete['arvore'], label: 'árvore' },
          { id: 'sol', svg: imageAssets.logic.complete['sol'], label: 'sol' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: grande → pequeno → grande → ? (pequeno)'
      },
      { 
        id: 9, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'cao-amarelo', svg: imageAssets.logic.complete['cao-amarelo'], label: 'cachorro amarelo' },
          { id: 'cao-amarelo', svg: imageAssets.logic.complete['cao-amarelo'], label: 'cachorro amarelo' },
          { id: 'cao-azul', svg: imageAssets.logic.complete['cao-azul'], label: 'cachorro azul' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'cao-azul',
        options: [
          { id: 'cao-azul', svg: imageAssets.logic.complete['cao-azul'], label: 'cachorro azul' },
          { id: 'gato-amarelo', svg: imageAssets.logic.complete['gato-amarelo'], label: 'gato amarelo' },
          { id: 'gato-azul', svg: imageAssets.logic.complete['gato-azul'], label: 'gato azul' },
          { id: 'estrela', svg: imageAssets.logic.complete['estrela'], label: 'estrela' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: repeat-amarelo → repeat-azul → ?'
      },
      { 
        id: 10, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'peixe', svg: imageAssets.logic.complete['peixe'], label: 'peixe' },
          { id: 'passaro', svg: imageAssets.logic.complete['passaro'], label: 'pássaro' },
          { id: 'peixe', svg: imageAssets.logic.complete['peixe'], label: 'peixe' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'passaro',
        options: [
          { id: 'passaro', svg: imageAssets.logic.complete['passaro'], label: 'pássaro' },
          { id: 'sol', svg: imageAssets.logic.complete['sol'], label: 'sol' },
          { id: 'estrela', svg: imageAssets.logic.complete['estrela'], label: 'estrela' },
          { id: 'carro', svg: imageAssets.logic.complete['carro'], label: 'carro' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: aquático → voador → aquático → ? (voador)'
      },
      { 
        id: 11, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'cao-amarelo', svg: imageAssets.logic.complete['cao-amarelo'], label: 'cachorro amarelo' },
          { id: 'gato-amarelo', svg: imageAssets.logic.complete['gato-amarelo'], label: 'gato amarelo' },
          { id: 'cao-amarelo', svg: imageAssets.logic.complete['cao-amarelo'], label: 'cachorro amarelo' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'gato-amarelo',
        options: [
          { id: 'gato-amarelo', svg: imageAssets.logic.complete['gato-amarelo'], label: 'gato amarelo' },
          { id: 'cao-azul', svg: imageAssets.logic.complete['cao-azul'], label: 'cachorro azul' },
          { id: 'gato-azul', svg: imageAssets.logic.complete['gato-azul'], label: 'gato azul' },
          { id: 'pato', svg: imageAssets.logic.complete['pato'], label: 'pato' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: cachorro → gato → cachorro → ? (gato)'
      },
      { 
        id: 12, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'elefante-pequeno', svg: imageAssets.logic.complete['elefante-pequeno'], label: 'elefante pequeno' },
          { id: 'elefante-pequeno', svg: imageAssets.logic.complete['elefante-pequeno'], label: 'elefante pequeno' },
          { id: 'leao-pequeno', svg: imageAssets.logic.complete['leao-pequeno'], label: 'leão pequeno' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'leao-pequeno',
        options: [
          { id: 'leao-pequeno', svg: imageAssets.logic.complete['leao-pequeno'], label: 'leão pequeno' },
          { id: 'morango', svg: imageAssets.logic.complete['morango'], label: 'morango' },
          { id: 'arvore', svg: imageAssets.logic.complete['arvore'], label: 'árvore' },
          { id: 'sol', svg: imageAssets.logic.complete['sol'], label: 'sol' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: repeat elefante → repeat leão → ?'
      },
      { 
        id: 13, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'peixe-pequeno', svg: imageAssets.logic.complete['peixe-pequeno'], label: 'peixe pequeno' },
          { id: 'peixe-grande', svg: imageAssets.logic.complete['peixe-grande'], label: 'peixe grande' },
          { id: 'peixe-pequeno', svg: imageAssets.logic.complete['peixe-pequeno'], label: 'peixe pequeno' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'peixe-grande',
        options: [
          { id: 'peixe-grande', svg: imageAssets.logic.complete['peixe-grande'], label: 'peixe grande' },
          { id: 'passaro-pequeno', svg: imageAssets.logic.complete['passaro-pequeno'], label: 'pássaro pequeno' },
          { id: 'morango', svg: imageAssets.logic.complete['morango'], label: 'morango' },
          { id: 'carro', svg: imageAssets.logic.complete['carro'], label: 'carro' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: pequeno → grande → pequeno → ? (grande)'
      },
      { 
        id: 14, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'gato-pequeno', svg: imageAssets.logic.complete['gato-pequeno'], label: 'gato pequeno' },
          { id: 'cachorro-pequeno', svg: imageAssets.logic.complete['cachorro-pequeno'], label: 'cachorro pequeno' },
          { id: 'gato-pequeno', svg: imageAssets.logic.complete['gato-pequeno'], label: 'gato pequeno' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'cachorro-pequeno',
        options: [
          { id: 'cachorro-pequeno', svg: imageAssets.logic.complete['cachorro-pequeno'], label: 'cachorro pequeno' },
          { id: 'bola', svg: imageAssets.logic.complete['bola'], label: 'bola' },
          { id: 'maca', svg: imageAssets.logic.complete['maca'], label: 'maçã' },
          { id: 'casa', svg: imageAssets.logic.complete['casa'], label: 'casa' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: gato → cachorro → gato → ? (cachorro)'
      },
      { 
        id: 15, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'leao-grande', svg: imageAssets.logic.complete['leao-grande'], label: 'leão grande' },
          { id: 'leao-pequeno', svg: imageAssets.logic.complete['leao-pequeno'], label: 'leão pequeno' },
          { id: 'leao-grande', svg: imageAssets.logic.complete['leao-grande'], label: 'leão grande' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'leao-pequeno',
        options: [
          { id: 'leao-pequeno', svg: imageAssets.logic.complete['leao-pequeno'], label: 'leão pequeno' },
          { id: 'morango', svg: imageAssets.logic.complete['morango'], label: 'morango' },
          { id: 'arvore', svg: imageAssets.logic.complete['arvore'], label: 'árvore' },
          { id: 'sol', svg: imageAssets.logic.complete['sol'], label: 'sol' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: grande → pequeno → grande → ? (pequeno)'
      },
      { 
        id: 16, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'passaro-grande', svg: imageAssets.logic.complete['passaro-grande'], label: 'pássaro grande' },
          { id: 'passaro-grande', svg: imageAssets.logic.complete['passaro-grande'], label: 'pássaro grande' },
          { id: 'peixe-grande', svg: imageAssets.logic.complete['peixe-grande'], label: 'peixe grande' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'peixe-grande',
        options: [
          { id: 'peixe-grande', svg: imageAssets.logic.complete['peixe-grande'], label: 'peixe grande' },
          { id: 'estrela', svg: imageAssets.logic.complete['estrela'], label: 'estrela' },
          { id: 'carro', svg: imageAssets.logic.complete['carro'], label: 'carro' },
          { id: 'pato', svg: imageAssets.logic.complete['pato'], label: 'pato' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: repeat pássaro → repeat peixe → ?'
      },
      { 
        id: 17, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'gato-azul', svg: imageAssets.logic.complete['gato-azul'], label: 'gato azul' },
          { id: 'gato-amarelo', svg: imageAssets.logic.complete['gato-amarelo'], label: 'gato amarelo' },
          { id: 'cao-azul', svg: imageAssets.logic.complete['cao-azul'], label: 'cachorro azul' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'cao-amarelo',
        options: [
          { id: 'cao-amarelo', svg: imageAssets.logic.complete['cao-amarelo'], label: 'cachorro amarelo' },
          { id: 'cao-azul', svg: imageAssets.logic.complete['cao-azul'], label: 'cachorro azul' },
          { id: 'pato', svg: imageAssets.logic.complete['pato'], label: 'pato' },
          { id: 'sol', svg: imageAssets.logic.complete['sol'], label: 'sol' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: azul-amarelo → azul-amarelo → ?'
      },
      { 
        id: 18, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'peixe', svg: imageAssets.logic.complete['peixe'], label: 'peixe' },
          { id: 'sol', svg: imageAssets.logic.complete['sol'], label: 'sol' },
          { id: 'peixe', svg: imageAssets.logic.complete['peixe'], label: 'peixe' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'sol',
        options: [
          { id: 'sol', svg: imageAssets.logic.complete['sol'], label: 'sol' },
          { id: 'estrela', svg: imageAssets.logic.complete['estrela'], label: 'estrela' },
          { id: 'carro', svg: imageAssets.logic.complete['carro'], label: 'carro' },
          { id: 'arvore', svg: imageAssets.logic.complete['arvore'], label: 'árvore' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: animal → natureza → animal → ? (natureza)'
      },
      { 
        id: 19, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'cao-amarelo', svg: imageAssets.logic.complete['cao-amarelo'], label: 'cachorro amarelo' },
          { id: 'peixe', svg: imageAssets.logic.complete['peixe'], label: 'peixe' },
          { id: 'cao-amarelo', svg: imageAssets.logic.complete['cao-amarelo'], label: 'cachorro amarelo' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'peixe',
        options: [
          { id: 'peixe', svg: imageAssets.logic.complete['peixe'], label: 'peixe' },
          { id: 'pato', svg: imageAssets.logic.complete['pato'], label: 'pato' },
          { id: 'passaro', svg: imageAssets.logic.complete['passaro'], label: 'pássaro' },
          { id: 'sol', svg: imageAssets.logic.complete['sol'], label: 'sol' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: terrestrial → aquático → terrestrial → ? (aquático)'
      },
      { 
        id: 20, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'elefante-grande', svg: imageAssets.logic.complete['elefante-grande'], label: 'elefante grande' },
          { id: 'cachorro-pequeno', svg: imageAssets.logic.complete['cachorro-pequeno'], label: 'cachorro pequeno' },
          { id: 'elefante-grande', svg: imageAssets.logic.complete['elefante-grande'], label: 'elefante grande' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'cachorro-pequeno',
        options: [
          { id: 'cachorro-pequeno', svg: imageAssets.logic.complete['cachorro-pequeno'], label: 'cachorro pequeno' },
          { id: 'gato-pequeno', svg: imageAssets.logic.complete['gato-pequeno'], label: 'gato pequeno' },
          { id: 'morango', svg: imageAssets.logic.complete['morango'], label: 'morango' },
          { id: 'arvore', svg: imageAssets.logic.complete['arvore'], label: 'árvore' }
        ],
        imageType: 'svg',
        explanation: 'Segue o padrão: grande → pequeno → grande → ? (pequeno)'
      },
      { 
        id: 21, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'gato-amarelo', svg: imageAssets.logic.complete['gato-amarelo'], label: 'gato amarelo' },
          { id: 'gato-amarelo', svg: imageAssets.logic.complete['gato-amarelo'], label: 'gato amarelo' },
          { id: 'gato-azul', svg: imageAssets.logic.complete['gato-azul'], label: 'gato azul' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'gato-azul',
        options: [
          { id: 'gato-azul', svg: imageAssets.logic.complete['gato-azul'], label: 'gato azul' },
          { id: 'cao-amarelo', svg: imageAssets.logic.complete['cao-amarelo'], label: 'cachorro amarelo' },
          { id: 'peixe', svg: imageAssets.logic.complete['peixe'], label: 'peixe' },
          { id: 'sol', svg: imageAssets.logic.complete['sol'], label: 'sol' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: 2 amarelos → 1 azul → ?'
      },
      { 
        id: 22, 
        type: 'complete-image', 
        question: 'Complete a sequência seguindo a lógica:',
        items: [
          { id: 'passaro-pequeno', svg: imageAssets.logic.complete['passaro-pequeno'], label: 'pássaro pequeno' },
          { id: 'passaro-grande', svg: imageAssets.logic.complete['passaro-grande'], label: 'pássaro grande' },
          { id: 'peixe-pequeno', svg: imageAssets.logic.complete['peixe-pequeno'], label: 'peixe pequeno' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'peixe-grande',
        options: [
          { id: 'peixe-grande', svg: imageAssets.logic.complete['peixe-grande'], label: 'peixe grande' },
          { id: 'passaro-pequeno2', svg: imageAssets.logic.complete['passaro-pequeno'], label: 'pássaro pequeno' },
          { id: 'morango', svg: imageAssets.logic.complete['morango'], label: 'morango' },
          { id: 'arvore', svg: imageAssets.logic.complete['arvore'], label: 'árvore' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: voador pequeno → voador grande → aquático pequeno → ?'
      },
      { 
        id: 23, 
        type: 'complete-image', 
        question: 'Complete com a lógica:',
        items: [
          { id: 'leao-pequeno', svg: imageAssets.logic.complete['leao-pequeno'], label: 'leão pequeno' },
          { id: 'leao-pequeno', svg: imageAssets.logic.complete['leao-pequeno'], label: 'leão pequeno' },
          { id: 'leao-grande', svg: imageAssets.logic.complete['leao-grande'], label: 'leão grande' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'leao-grande',
        options: [
          { id: 'leao-grande2', svg: imageAssets.logic.complete['leao-grande'], label: 'leão grande' },
          { id: 'elefante-pequeno', svg: imageAssets.logic.complete['elefante-pequeno'], label: 'elefante pequeno' },
          { id: 'casa', svg: imageAssets.logic.complete['casa'], label: 'casa' },
          { id: 'bola', svg: imageAssets.logic.complete['bola'], label: 'bola' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: 2 pequenos → 1 grande → ?'
      },
      { 
        id: 24, 
        type: 'complete-image', 
        question: 'Qual animal completa?',
        items: [
          { id: 'cao-azul', svg: imageAssets.logic.complete['cao-azul'], label: 'cachorro azul' },
          { id: 'gato-amarelo', svg: imageAssets.logic.complete['gato-amarelo'], label: 'gato amarelo' },
          { id: 'cao-azul', svg: imageAssets.logic.complete['cao-azul'], label: 'cachorro azul' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'gato-amarelo',
        options: [
          { id: 'gato-amarelo2', svg: imageAssets.logic.complete['gato-amarelo'], label: 'gato amarelo' },
          { id: 'cao-amarelo', svg: imageAssets.logic.complete['cao-amarelo'], label: 'cachorro amarelo' },
          { id: 'pato', svg: imageAssets.logic.complete['pato'], label: 'pato' },
          { id: 'sol', svg: imageAssets.logic.complete['sol'], label: 'sol' }
        ],
        imageType: 'svg',
        explanation: 'Padrão alternado: cachorro, gato, cachorro, ?'
      },
      { 
        id: 25, 
        type: 'complete-image', 
        question: 'Continue a sequência:',
        items: [
          { id: 'peixe-pequeno', svg: imageAssets.logic.complete['peixe-pequeno'], label: 'peixe pequeno' },
          { id: 'peixe-pequeno', svg: imageAssets.logic.complete['peixe-pequeno'], label: 'peixe pequeno' },
          { id: 'passaro-grande', svg: imageAssets.logic.complete['passaro-grande'], label: 'pássaro grande' },
          { id: 'peixe-pequeno', svg: imageAssets.logic.complete['peixe-pequeno'], label: 'peixe pequeno' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'passaro-grande',
        options: [
          { id: 'passaro-grande2', svg: imageAssets.logic.complete['passaro-grande'], label: 'pássaro grande' },
          { id: 'peixe-grande', svg: imageAssets.logic.complete['peixe-grande'], label: 'peixe grande' },
          { id: 'morango', svg: imageAssets.logic.complete['morango'], label: 'morango' },
          { id: 'carro', svg: imageAssets.logic.complete['carro'], label: 'carro' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: 2 peixes pequenos, 1 pássaro grande, 1 peixe pequeno, ?'
      },
      { 
        id: 26, 
        type: 'complete-image', 
        question: 'Complete a lógica:',
        items: [
          { id: 'elefante-pequeno', svg: imageAssets.logic.complete['elefante-pequeno'], label: 'elefante pequeno' },
          { id: 'gato-pequeno', svg: imageAssets.logic.complete['gato-pequeno'], label: 'gato pequeno' },
          { id: 'elefante-pequeno', svg: imageAssets.logic.complete['elefante-pequeno'], label: 'elefante pequeno' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'gato-pequeno',
        options: [
          { id: 'gato-pequeno2', svg: imageAssets.logic.complete['gato-pequeno'], label: 'gato pequeno' },
          { id: 'elefante-grande', svg: imageAssets.logic.complete['elefante-grande'], label: 'elefante grande' },
          { id: 'arvore', svg: imageAssets.logic.complete['arvore'], label: 'árvore' },
          { id: 'sol', svg: imageAssets.logic.complete['sol'], label: 'sol' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: grande (elefante) → pequeno (gato) → grande (elefante) → ?'
      },
      { 
        id: 27, 
        type: 'complete-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'passaro', svg: imageAssets.logic.complete['passaro'], label: 'pássaro' },
          { id: 'peixe', svg: imageAssets.logic.complete['peixe'], label: 'peixe' },
          { id: 'passaro', svg: imageAssets.logic.complete['passaro'], label: 'pássaro' },
          { id: 'peixe', svg: imageAssets.logic.complete['peixe'], label: 'peixe' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'passaro',
        options: [
          { id: 'passaro2', svg: imageAssets.logic.complete['passaro'], label: 'pássaro' },
          { id: 'sol', svg: imageAssets.logic.complete['sol'], label: 'sol' },
          { id: 'arvore', svg: imageAssets.logic.complete['arvore'], label: 'árvore' },
          { id: 'carro', svg: imageAssets.logic.complete['carro'], label: 'carro' }
        ],
        imageType: 'svg',
        explanation: 'Padrão alternado: pássaro, peixe, pássaro, peixe, ?'
      },
      { 
        id: 28, 
        type: 'complete-image', 
        question: 'Complete a sequência:',
        items: [
          { id: 'cachorro-pequeno', svg: imageAssets.logic.complete['cachorro-pequeno'], label: 'cachorro pequeno' },
          { id: 'gato-grande', svg: imageAssets.logic.complete['gato-grande'], label: 'gato grande' },
          { id: 'cachorro-pequeno', svg: imageAssets.logic.complete['cachorro-pequeno'], label: 'cachorro pequeno' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'gato-grande',
        options: [
          { id: 'gato-grande2', svg: imageAssets.logic.complete['gato-grande'], label: 'gato grande' },
          { id: 'elefante-pequeno', svg: imageAssets.logic.complete['elefante-pequeno'], label: 'elefante pequeno' },
          { id: 'bola', svg: imageAssets.logic.complete['bola'], label: 'bola' },
          { id: 'maca', svg: imageAssets.logic.complete['maca'], label: 'maçã' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: pequeno → grande → pequeno → ?'
      },
      { 
        id: 29, 
        type: 'complete-image', 
        question: 'Qual imagem completa?',
        items: [
          { id: 'leao-grande', svg: imageAssets.logic.complete['leao-grande'], label: 'leão grande' },
          { id: 'elefante-pequeno', svg: imageAssets.logic.complete['elefante-pequeno'], label: 'elefante pequeno' },
          { id: 'leao-grande', svg: imageAssets.logic.complete['leao-grande'], label: 'leão grande' },
          { id: 'elefante-pequeno', svg: imageAssets.logic.complete['elefante-pequeno'], label: 'elefante pequeno' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'leao-grande',
        options: [
          { id: 'leao-grande2', svg: imageAssets.logic.complete['leao-grande'], label: 'leão grande' },
          { id: 'elefante-pequeno2', svg: imageAssets.logic.complete['elefante-pequeno'], label: 'elefante pequeno' },
          { id: 'morango', svg: imageAssets.logic.complete['morango'], label: 'morango' },
          { id: 'sol', svg: imageAssets.logic.complete['sol'], label: 'sol' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: grande, pequeno, grande, pequeno, ?'
      },
      { 
        id: 30, 
        type: 'complete-image', 
        question: 'O que falta para completar?',
        items: [
          { id: 'gato-azul', svg: imageAssets.logic.complete['gato-azul'], label: 'gato azul' },
          { id: 'cao-azul', svg: imageAssets.logic.complete['cao-azul'], label: 'cachorro azul' },
          { id: 'gato-azul', svg: imageAssets.logic.complete['gato-azul'], label: 'gato azul' },
          { id: 'cao-azul', svg: imageAssets.logic.complete['cao-azul'], label: 'cachorro azul' },
          { id: 'gato-azul', svg: imageAssets.logic.complete['gato-azul'], label: 'gato azul' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'cao-azul',
        options: [
          { id: 'cao-azul2', svg: imageAssets.logic.complete['cao-azul'], label: 'cachorro azul' },
          { id: 'gato-amarelo', svg: imageAssets.logic.complete['gato-amarelo'], label: 'gato amarelo' },
          { id: 'passaro', svg: imageAssets.logic.complete['passaro'], label: 'pássaro' },
          { id: 'peixe', svg: imageAssets.logic.complete['peixe'], label: 'peixe' }
        ],
        imageType: 'svg',
        explanation: 'Padrão de 4: gato, cachorro, gato, cachorro, gato, ?'
      }
    ]
  },
  oddOneImage: {
    fruits: [
      { 
        id: 1, 
        type: 'odd-one-image', 
        question: 'Qual objeto não pertence ao grupo?',
        items: [
          { id: 'banana', svg: imageAssets.logic.oddOne['banana-outline'], label: 'banana', style: 'outline' },
          { id: 'pera', svg: imageAssets.logic.oddOne['pera-outline'], label: 'pera', style: 'outline' },
          { id: 'brinquedo', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'brinquedo', style: 'outline' }
        ],
        answer: 'brinquedo',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Banana e pera são frutas, brinquedo não é'
      },
      { 
        id: 2, 
        type: 'odd-one-image', 
        question: 'Qual objeto não pertence ao grupo?',
        items: [
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' },
          { id: 'laranja', svg: imageAssets.logic.oddOne['laranja-outline'], label: 'laranja', style: 'outline' },
          { id: 'carro', svg: imageAssets.logic.oddOne['carro-outline'], label: 'carro', style: 'outline' }
        ],
        answer: 'carro',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Maçã e laranja são frutas, carro não é'
      },
      { 
        id: 3, 
        type: 'odd-one-image', 
        question: 'Qual objeto não pertence ao grupo?',
        items: [
          { id: 'uva', svg: imageAssets.logic.oddOne['uva-outline'], label: 'uva', style: 'outline' },
          { id: 'morango', svg: imageAssets.logic.oddOne['morango-outline'], label: 'morangos', style: 'outline' },
          { id: 'livro', svg: imageAssets.logic.oddOne['livro-outline'], label: 'livro', style: 'outline' }
        ],
        answer: 'livro',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Uva e morangos são frutas, livro não é'
      },
      { 
        id: 4, 
        type: 'odd-one-image', 
        question: 'Qual fruta não pertence?',
        items: [
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' },
          { id: 'banana', svg: imageAssets.logic.oddOne['banana-outline'], label: 'banana', style: 'outline' },
          { id: 'bola', svg: imageAssets.logic.oddOne['bola-outline'], label: 'bola', style: 'outline' }
        ],
        answer: 'bola',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Maçã e banana são frutas, bola é brinquedo'
      },
      { 
        id: 5, 
        type: 'odd-one-image', 
        question: 'Qual não é uma fruta tropical?',
        items: [
          { id: 'manga', svg: imageAssets.logic.oddOne['morango-outline'], label: 'manga', style: 'outline' },
          { id: 'abacaxi', svg: imageAssets.logic.oddOne['uva-outline'], label: 'abacaxi', style: 'outline' },
          { id: 'cenoura', svg: imageAssets.logic.oddOne['livro-outline'], label: 'cenoura', style: 'outline' }
        ],
        answer: 'cenoura',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Manga e abacaxi são frutas tropicais, cenoura é vegetal'
      },
      { 
        id: 6, 
        type: 'odd-one-image', 
        question: 'Qual objeto não é fruta?',
        items: [
          { id: 'pera', svg: imageAssets.logic.oddOne['pera-outline'], label: 'pera', style: 'outline' },
          { id: 'uva', svg: imageAssets.logic.oddOne['uva-outline'], label: 'uva', style: 'outline' },
          { id: 'caixa', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'caixa', style: 'outline' }
        ],
        answer: 'caixa',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Pera e uva são frutas, caixa é objeto'
      },
      { 
        id: 7, 
        type: 'odd-one-image', 
        question: 'Qual não é uma berry?',
        items: [
          { id: 'morango', svg: imageAssets.logic.oddOne['morango-outline'], label: 'morango', style: 'outline' },
          { id: 'uva', svg: imageAssets.logic.oddOne['uva-outline'], label: 'uva', style: 'outline' },
          { id: 'laranja', svg: imageAssets.logic.oddOne['laranja-outline'], label: 'laranja', style: 'outline' }
        ],
        answer: 'laranja',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Morango e uva são bagas, laranja é cítrico'
      },
      { 
        id: 8, 
        type: 'odd-one-image', 
        question: 'Qual objeto não é comida?',
        items: [
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' },
          { id: 'banana', svg: imageAssets.logic.oddOne['banana-outline'], label: 'banana', style: 'outline' },
          { id: 'boneca', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'boneca', style: 'outline' }
        ],
        answer: 'boneca',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Maçã e banana são comidas, boneca é brinquedo'
      },
      { 
        id: 9, 
        type: 'odd-one-image', 
        question: 'Qual não é uma fruta vermelha?',
        items: [
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã vermelha', style: 'outline' },
          { id: 'morango', svg: imageAssets.logic.oddOne['morango-outline'], label: 'morango', style: 'outline' },
          { id: 'banana', svg: imageAssets.logic.oddOne['banana-outline'], label: 'banana', style: 'outline' }
        ],
        answer: 'banana',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Maçã e morango são vermelhos, banana é amarela'
      },
      { 
        id: 10, 
        type: 'odd-one-image', 
        question: 'Qual objeto é diferente?',
        items: [
          { id: 'uva', svg: imageAssets.logic.oddOne['uva-outline'], label: 'uva', style: 'outline' },
          { id: 'melancia', svg: imageAssets.logic.oddOne['morango-outline'], label: 'melancia', style: 'outline' },
          { id: 'relogio', svg: imageAssets.logic.oddOne['livro-outline'], label: 'relógio', style: 'outline' }
        ],
        answer: 'relogio',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Uva e melancia são frutas, relógio é acessório'
      },
      { 
        id: 11, 
        type: 'odd-one-image', 
        question: 'Qual não é uma fruta com sementes?',
        items: [
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' },
          { id: 'laranja', svg: imageAssets.logic.oddOne['laranja-outline'], label: 'laranja', style: 'outline' },
          { id: 'morango', svg: imageAssets.logic.oddOne['morango-outline'], label: 'morango', style: 'outline' }
        ],
        answer: 'morango',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Maçã e laranja têm sementes internas, morango tem sementes externas'
      },
      { 
        id: 12, 
        type: 'odd-one-image', 
        question: 'Qual objeto não cresce em árvore?',
        items: [
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' },
          { id: 'pera', svg: imageAssets.logic.oddOne['pera-outline'], label: 'pera', style: 'outline' },
          { id: 'batata', svg: imageAssets.logic.oddOne['bola-outline'], label: 'batata', style: 'outline' }
        ],
        answer: 'batata',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Maçã e pera crescem em árvores, batata cresce na terra'
      },
      { 
        id: 13, 
        type: 'odd-one-image', 
        question: 'Qual não é um citrus?',
        items: [
          { id: 'laranja', svg: imageAssets.logic.oddOne['laranja-outline'], label: 'laranja', style: 'outline' },
          { id: 'limao', svg: imageAssets.logic.oddOne['uva-outline'], label: 'limão', style: 'outline' },
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' }
        ],
        answer: 'maca',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Laranja e limão são cítricos, maçã não é'
      },
      { 
        id: 14, 
        type: 'odd-one-image', 
        question: 'Qual fruta tem formato diferente?',
        items: [
          { id: 'banana', svg: imageAssets.logic.oddOne['banana-outline'], label: 'banana', style: 'outline' },
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' },
          { id: 'uva', svg: imageAssets.logic.oddOne['uva-outline'], label: 'uva', style: 'outline' }
        ],
        answer: 'banana',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Maçã e uva são redondas, banana é alongada'
      },
      { 
        id: 15, 
        type: 'odd-one-image', 
        question: 'Qual não é uma fruta de clima frio?',
        items: [
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' },
          { id: 'uva', svg: imageAssets.logic.oddOne['uva-outline'], label: 'uva', style: 'outline' },
          { id: 'manga', svg: imageAssets.logic.oddOne['morango-outline'], label: 'manga', style: 'outline' }
        ],
        answer: 'manga',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Maçã e uva cresbem em clima frio, manga precisa de calor'
      },
      { 
        id: 16, 
        type: 'odd-one-image', 
        question: 'Qual objeto é uma fruta seca?',
        items: [
          { id: 'uva', svg: imageAssets.logic.oddOne['uva-outline'], label: 'uva passa', style: 'outline' },
          { id: 'banana', svg: imageAssets.logic.oddOne['banana-outline'], label: 'banana', style: 'outline' },
          { id: 'pera', svg: imageAssets.logic.oddOne['pera-outline'], label: 'pera', style: 'outline' }
        ],
        answer: 'uva',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Uva passa é uva seca, banana e pera são frescas'
      },
      { 
        id: 17, 
        type: 'odd-one-image', 
        question: 'Qual não é uma fruta verde?',
        items: [
          { id: 'pera', svg: imageAssets.logic.oddOne['pera-outline'], label: 'pera', style: 'outline' },
          { id: 'uva', svg: imageAssets.logic.oddOne['uva-outline'], label: 'uva', style: 'outline' },
          { id: 'tomate', svg: imageAssets.logic.oddOne['maca-outline'], label: 'tomate', style: 'outline' }
        ],
        answer: 'tomate',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Pera e uva podem ser verdes, tomate é vermelho'
      },
      { 
        id: 18, 
        type: 'odd-one-image', 
        question: 'Qual fruta não tem casca?',
        items: [
          { id: 'uva', svg: imageAssets.logic.oddOne['uva-outline'], label: 'uva', style: 'outline' },
          { id: 'banana', svg: imageAssets.logic.oddOne['banana-outline'], label: 'banana', style: 'outline' },
          { id: 'laranja', svg: imageAssets.logic.oddOne['laranja-outline'], label: 'laranja', style: 'outline' }
        ],
        answer: 'uva',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Uva não tem casca, banana e laranja têm'
      },
      { 
        id: 19, 
        type: 'odd-one-image', 
        question: 'Qual não é uma fruta brasileira?',
        items: [
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' },
          { id: 'goiaba', svg: imageAssets.logic.oddOne['morango-outline'], label: 'goiaba', style: 'outline' },
          { id: 'manga', svg: imageAssets.logic.oddOne['uva-outline'], label: 'manga', style: 'outline' }
        ],
        answer: 'maca',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Goiaba e manga são brasileiras, maçã não é'
      },
      { 
        id: 20, 
        type: 'odd-one-image', 
        question: 'Qual objeto é uma fruta exótica?',
        items: [
          { id: 'kiwi', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'kiwi', style: 'outline' },
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' },
          { id: 'banana', svg: imageAssets.logic.oddOne['banana-outline'], label: 'banana', style: 'outline' }
        ],
        answer: 'kiwi',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Kiwi é fruta exótica, maçã e banana são comuns'
      },
      { 
        id: 21, 
        type: 'odd-one-image', 
        question: 'Qual fruta não é consumida no Brasil?',
        items: [
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' },
          { id: 'pera', svg: imageAssets.logic.oddOne['pera-outline'], label: 'pera', style: 'outline' },
          { id: 'lichia', svg: imageAssets.logic.oddOne['bola-outline'], label: 'lichia', style: 'outline' }
        ],
        answer: 'lichia',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Maçã e pera são comuns no Brasil, lichia é rara'
      },
      { 
        id: 22, 
        type: 'odd-one-image', 
        question: 'Qual não é uma fruta de caroço?',
        items: [
          { id: 'pessego', svg: imageAssets.logic.oddOne['morango-outline'], label: 'pêssego', style: 'outline' },
          { id: 'ameixa', svg: imageAssets.logic.oddOne['uva-outline'], label: 'ameixa', style: 'outline' },
          { id: 'banana', svg: imageAssets.logic.oddOne['banana-outline'], label: 'banana', style: 'outline' }
        ],
        answer: 'banana',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Pêssego e ameixa têm caroço, banana não tem'
      },
      { 
        id: 23, 
        type: 'odd-one-image', 
        question: 'Qual fruta tem formato de lua?',
        items: [
          { id: 'banana', svg: imageAssets.logic.oddOne['banana-outline'], label: 'banana', style: 'outline' },
          { id: 'laranja', svg: imageAssets.logic.oddOne['laranja-outline'], label: 'laranja', style: 'outline' },
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' }
        ],
        answer: 'banana',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Banana tem formato de lua crescente'
      },
      { 
        id: 24, 
        type: 'odd-one-image', 
        question: 'Qual não é uma fruta de verão?',
        items: [
          { id: 'melancia', svg: imageAssets.logic.oddOne['morango-outline'], label: 'melancia', style: 'outline' },
          { id: 'abacaxi', svg: imageAssets.logic.oddOne['uva-outline'], label: 'abacaxi', style: 'outline' },
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' }
        ],
        answer: 'maca',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Melancia e abacaxi são de verão, maçã é de inverno'
      },
      { 
        id: 25, 
        type: 'odd-one-image', 
        question: 'Qual objeto é uma fruta tropical?',
        items: [
          { id: 'abacaxi', svg: imageAssets.logic.oddOne['uva-outline'], label: 'abacaxi', style: 'outline' },
          { id: 'coco', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'coco', style: 'outline' },
          { id: 'pera', svg: imageAssets.logic.oddOne['pera-outline'], label: 'pera', style: 'outline' }
        ],
        answer: 'abacaxi',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Abacaxi e coco são tropicais, pera é temperada'
      },
      { 
        id: 26, 
        type: 'odd-one-image', 
        question: 'Qual fruta é uma baga?',
        items: [
          { id: 'uva', svg: imageAssets.logic.oddOne['uva-outline'], label: 'uva', style: 'outline' },
          { id: 'morango', svg: imageAssets.logic.oddOne['morango-outline'], label: 'morango', style: 'outline' },
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' }
        ],
        answer: 'uva',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Uva e morango são bagas tecnicamente'
      },
      { 
        id: 27, 
        type: 'odd-one-image', 
        question: 'Qual não é uma fruta de árvore frutífera?',
        items: [
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' },
          { id: 'pera', svg: imageAssets.logic.oddOne['pera-outline'], label: 'pera', style: 'outline' },
          { id: 'abacaxi', svg: imageAssets.logic.oddOne['uva-outline'], label: 'abacaxi', style: 'outline' }
        ],
        answer: 'abacaxi',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Maçã e pera nascem em árvores, abacaxi no chão'
      },
      { 
        id: 28, 
        type: 'odd-one-image', 
        question: 'Qual fruta é originária do Brasil?',
        items: [
          { id: 'goiaba', svg: imageAssets.logic.oddOne['morango-outline'], label: 'goiaba', style: 'outline' },
          { id: 'laranja', svg: imageAssets.logic.oddOne['laranja-outline'], label: 'laranja', style: 'outline' },
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' }
        ],
        answer: 'goiaba',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Goiaba é brasileira, laranja e maçã são estrangeiras'
      },
      { 
        id: 29, 
        type: 'odd-one-image', 
        question: 'Qual objeto é uma fruta grande?',
        items: [
          { id: 'melancia', svg: imageAssets.logic.oddOne['morango-outline'], label: 'melancia', style: 'outline' },
          { id: 'uva', svg: imageAssets.logic.oddOne['uva-outline'], label: 'uva', style: 'outline' },
          { id: 'cereja', svg: imageAssets.logic.oddOne['bola-outline'], label: 'cereja', style: 'outline' }
        ],
        answer: 'melancia',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Melancia é grande, uva e cereja são pequenas'
      },
      { 
        id: 30, 
        type: 'odd-one-image', 
        question: 'Qual fruta não precisa de refrigeração?',
        items: [
          { id: 'banana', svg: imageAssets.logic.oddOne['banana-outline'], label: 'banana', style: 'outline' },
          { id: 'maca', svg: imageAssets.logic.oddOne['maca-outline'], label: 'maçã', style: 'outline' },
          { id: 'abacaxi', svg: imageAssets.logic.oddOne['uva-outline'], label: 'abacaxi', style: 'outline' }
        ],
        answer: 'banana',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Banana madura não precisa de geladeira'
      }
    ],
    animals: [
      { 
        id: 1, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'cao', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'cachorro', style: 'outline' },
          { id: 'gato', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'gato', style: 'outline' },
          { id: 'peixe', svg: imageAssets.logic.oddOne['bola-outline'], label: 'peixe', style: 'outline' }
        ],
        answer: 'peixe',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Cachorro e gato são mamíferos, peixe não é'
      },
      { 
        id: 2, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'passaro', svg: imageAssets.logic.oddOne['bola-outline'], label: 'pássaro', style: 'outline' },
          { id: 'pato', svg: imageAssets.logic.oddOne['bola-outline'], label: 'pato', style: 'outline' },
          { id: 'peixe', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'peixe', style: 'outline' }
        ],
        answer: 'peixe',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Pássaro e pato são aves, peixe não é'
      },
      { 
        id: 3, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'leao', svg: imageAssets.logic.oddOne['bola-outline'], label: 'leão', style: 'outline' },
          { id: 'tigre', svg: imageAssets.logic.oddOne['bola-outline'], label: 'tigre', style: 'outline' },
          { id: 'elefante', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'elefante', style: 'outline' }
        ],
        answer: 'elefante',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Leão e tigre são felinos, elefante não é'
      },
      { 
        id: 4, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'cao', svg: imageAssets.logic.oddOne['bola-outline'], label: 'cachorro', style: 'outline' },
          { id: 'gato', svg: imageAssets.logic.oddOne['bola-outline'], label: 'gato', style: 'outline' },
          { id: 'coelho', svg: imageAssets.logic.oddOne['bola-outline'], label: 'coelho', style: 'outline' }
        ],
        answer: 'coelho',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Cachorro e gato são canídeos/felinos, coelho não é'
      },
      { 
        id: 5, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'tubarao', svg: imageAssets.logic.oddOne['bola-outline'], label: 'tubarão', style: 'outline' },
          { id: 'baleia', svg: imageAssets.logic.oddOne['bola-outline'], label: 'baleia', style: 'outline' },
          { id: 'cobra', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'cobra', style: 'outline' }
        ],
        answer: 'cobra',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Tubarão e baleia são aquaticos, cobra não é'
      },
      { 
        id: 6, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'raposa', svg: imageAssets.logic.oddOne['bola-outline'], label: 'raposa', style: 'outline' },
          { id: 'lobo', svg: imageAssets.logic.oddOne['bola-outline'], label: 'lobo', style: 'outline' },
          { id: 'urso', svg: imageAssets.logic.oddOne['bola-outline'], label: 'urso', style: 'outline' }
        ],
        answer: 'urso',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Raposa e lobo são canídeos, urso não é'
      },
      { 
        id: 7, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'cavalo', svg: imageAssets.logic.oddOne['bola-outline'], label: 'cavalo', style: 'outline' },
          { id: 'zebra', svg: imageAssets.logic.oddOne['bola-outline'], label: 'zebra', style: 'outline' },
          { id: 'rinoceronte', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'rinoceronte', style: 'outline' }
        ],
        answer: 'rinoceronte',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Cavalo e zebra são equídeos, rinoceronte não é'
      },
      { 
        id: 8, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'macaco', svg: imageAssets.logic.oddOne['bola-outline'], label: 'macaco', style: 'outline' },
          { id: 'gorila', svg: imageAssets.logic.oddOne['bola-outline'], label: 'gorila', style: 'outline' },
          { id: 'tigre', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'tigre', style: 'outline' }
        ],
        answer: 'tigre',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Macaco e gorila são primatas, tigre não é'
      },
      { 
        id: 9, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'crocodilo', svg: imageAssets.logic.oddOne['bola-outline'], label: 'crocodilo', style: 'outline' },
          { id: 'tartaruga', svg: imageAssets.logic.oddOne['bola-outline'], label: 'tartaruga', style: 'outline' },
          { id: 'leao', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'leão', style: 'outline' }
        ],
        answer: 'leao',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Crocodilo e tartaruga são répteis, leão não é'
      },
      { 
        id: 10, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'morcego', svg: imageAssets.logic.oddOne['bola-outline'], label: 'morcego', style: 'outline' },
          { id: 'passaro', svg: imageAssets.logic.oddOne['bola-outline'], label: 'pássaro', style: 'outline' },
          { id: 'cachorro', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'cachorro', style: 'outline' }
        ],
        answer: 'cachorro',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Morcego e pássaro são voadores, cachorro não é'
      },
      { 
        id: 11, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'pinguim', svg: imageAssets.logic.oddOne['bola-outline'], label: 'pinguim', style: 'outline' },
          { id: 'avestruz', svg: imageAssets.logic.oddOne['bola-outline'], label: 'avestruz', style: 'outline' },
          { id: 'peixe', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'peixe', style: 'outline' }
        ],
        answer: 'peixe',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Pinguim e avestruz são aves, peixe não é'
      },
      { 
        id: 12, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'tartaruga', svg: imageAssets.logic.oddOne['bola-outline'], label: 'tartaruga', style: 'outline' },
          { id: 'sapo', svg: imageAssets.logic.oddOne['bola-outline'], label: 'sapo', style: 'outline' },
          { id: 'peixe', svg: imageAssets.logic.oddOne['bola-outline'], label: 'peixe', style: 'outline' }
        ],
        answer: 'peixe',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Tartaruga e sapo são anfíbios, peixe não é'
      },
      { 
        id: 13, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'girafa', svg: imageAssets.logic.oddOne['bola-outline'], label: 'girafa', style: 'outline' },
          { id: 'zebra', svg: imageAssets.logic.oddOne['bola-outline'], label: 'zebra', style: 'outline' },
          { id: 'elefante', svg: imageAssets.logic.oddOne['bola-outline'], label: 'elefante', style: 'outline' }
        ],
        answer: 'elefante',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Girafa e zebra são artiodáctilos, elefante não é'
      },
      { 
        id: 14, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'cobra', svg: imageAssets.logic.oddOne['bola-outline'], label: 'cobra', style: 'outline' },
          { id: 'vipera', svg: imageAssets.logic.oddOne['bola-outline'], label: 'víbora', style: 'outline' },
          { id: 'jacare', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'jacaré', style: 'outline' }
        ],
        answer: 'jacare',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Cobra e víbora são serpentes, jacaré não é'
      },
      { 
        id: 15, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'morcego', svg: imageAssets.logic.oddOne['bola-outline'], label: 'morcego', style: 'outline' },
          { id: 'morcego2', svg: imageAssets.logic.oddOne['bola-outline'], label: 'morcego', style: 'outline' },
          { id: 'lagarto', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'lagarto', style: 'outline' }
        ],
        answer: 'lagarto',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Morcego é mamífero, lagarto é réptil'
      },
      { 
        id: 16, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'cachorro', svg: imageAssets.logic.oddOne['bola-outline'], label: 'cachorro', style: 'outline' },
          { id: 'gato', svg: imageAssets.logic.oddOne['bola-outline'], label: 'gato', style: 'outline' },
          { id: 'pato', svg: imageAssets.logic.oddOne['bola-outline'], label: 'pato', style: 'outline' }
        ],
        answer: 'pato',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Cachorro e gato são mamíferos, pato não é'
      },
      { 
        id: 17, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'lebre', svg: imageAssets.logic.oddOne['bola-outline'], label: 'lebre', style: 'outline' },
          { id: 'coelho', svg: imageAssets.logic.oddOne['bola-outline'], label: 'coelho', style: 'outline' },
          { id: 'rato', svg: imageAssets.logic.oddOne['bola-outline'], label: 'rato', style: 'outline' }
        ],
        answer: 'rato',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Lebre e coelho são lagomorfos, rato é roedor'
      },
      { 
        id: 18, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'peixe', svg: imageAssets.logic.oddOne['bola-outline'], label: 'peixe', style: 'outline' },
          { id: 'polvo', svg: imageAssets.logic.oddOne['bola-outline'], label: 'polvo', style: 'outline' },
          { id: 'cachorro', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'cachorro', style: 'outline' }
        ],
        answer: 'cachorro',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Peixe e polvo são invertebrados, cachorro não é'
      },
      { 
        id: 19, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'tubarao', svg: imageAssets.logic.oddOne['bola-outline'], label: 'tubarão', style: 'outline' },
          { id: 'raia', svg: imageAssets.logic.oddOne['bola-outline'], label: 'raia', style: 'outline' },
          { id: 'baleia', svg: imageAssets.logic.oddOne['bola-outline'], label: 'baleia', style: 'outline' }
        ],
        answer: 'baleia',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Tubarão e raia são peixes, baleia é mamífero'
      },
      { 
        id: 20, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'formiga', svg: imageAssets.logic.oddOne['bola-outline'], label: 'formiga', style: 'outline' },
          { id: 'abelha', svg: imageAssets.logic.oddOne['bola-outline'], label: 'abelha', style: 'outline' },
          { id: 'aranha', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'aranha', style: 'outline' }
        ],
        answer: 'aranha',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Formiga e abelha são himenópteros, aranha não é'
      },
      { 
        id: 21, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'leao', svg: imageAssets.logic.oddOne['bola-outline'], label: 'leão', style: 'outline' },
          { id: 'tigre', svg: imageAssets.logic.oddOne['bola-outline'], label: 'tigre', style: 'outline' },
          { id: 'elefante', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'elefante', style: 'outline' }
        ],
        answer: 'elefante',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Leão e tigre são felinos, elefante não é'
      },
      { 
        id: 22, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'pato', svg: imageAssets.logic.oddOne['bola-outline'], label: 'pato', style: 'outline' },
          { id: 'galinha', svg: imageAssets.logic.oddOne['bola-outline'], label: 'galinha', style: 'outline' },
          { id: 'morcego', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'morcego', style: 'outline' }
        ],
        answer: 'morcego',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Pato e galinha são aves, morcego é mamífero'
      },
      { 
        id: 23, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'crocodilo', svg: imageAssets.logic.oddOne['bola-outline'], label: 'crocodilo', style: 'outline' },
          { id: 'jacare', svg: imageAssets.logic.oddOne['bola-outline'], label: 'jacaré', style: 'outline' },
          { id: 'baleia', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'baleia', style: 'outline' }
        ],
        answer: 'baleia',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Crocodilo e jacaré são répteis, baleia é mamífero'
      },
      { 
        id: 24, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'polvo', svg: imageAssets.logic.oddOne['bola-outline'], label: 'polvo', style: 'outline' },
          { id: 'lula', svg: imageAssets.logic.oddOne['bola-outline'], label: 'lula', style: 'outline' },
          { id: 'peixe', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'peixe', style: 'outline' }
        ],
        answer: 'peixe',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Polvo e lula são cefalópodes, peixe não é'
      },
      { 
        id: 25, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'pinguim', svg: imageAssets.logic.oddOne['bola-outline'], label: 'pinguim', style: 'outline' },
          { id: 'avestruz', svg: imageAssets.logic.oddOne['bola-outline'], label: 'avestruz', style: 'outline' },
          { id: 'morcego', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'morcego', style: 'outline' }
        ],
        answer: 'morcego',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Pinguim e avestruz são ratitas, morcego voa'
      },
      { 
        id: 26, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'cachorro', svg: imageAssets.logic.oddOne['bola-outline'], label: 'cachorro', style: 'outline' },
          { id: 'gato', svg: imageAssets.logic.oddOne['bola-outline'], label: 'gato', style: 'outline' },
          { id: 'hamster', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'hamster', style: 'outline' }
        ],
        answer: 'hamster',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Cachorro e gato são carnívoros, hamster é roedor'
      },
      { 
        id: 27, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'cobra', svg: imageAssets.logic.oddOne['bola-outline'], label: 'cobra', style: 'outline' },
          { id: 'jiboia', svg: imageAssets.logic.oddOne['bola-outline'], label: 'jiboia', style: 'outline' },
          { id: 'lagarto', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'lagarto', style: 'outline' }
        ],
        answer: 'lagarto',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Cobra e jiboia são ofídios, lagarto não é'
      },
      { 
        id: 28, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'tubarao', svg: imageAssets.logic.oddOne['bola-outline'], label: 'tubarão', style: 'outline' },
          { id: 'arraia', svg: imageAssets.logic.oddOne['bola-outline'], label: 'arraia', style: 'outline' },
          { id: 'baleia', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'baleia', style: 'outline' }
        ],
        answer: 'baleia',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Tubarão e arraia são cartilaginosos, baleia não é'
      },
      { 
        id: 29, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'cavalo', svg: imageAssets.logic.oddOne['bola-outline'], label: 'cavalo', style: 'outline' },
          { id: 'jegue', svg: imageAssets.logic.oddOne['bola-outline'], label: 'jegue', style: 'outline' },
          { id: 'zebra', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'zebra', style: 'outline' }
        ],
        answer: 'zebra',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Cavalo e jegue são equídeos domésticos, zebra é selvagem'
      },
      { 
        id: 30, 
        type: 'odd-one-image', 
        question: 'Qual animal não pertence ao grupo?',
        items: [
          { id: 'lobo', svg: imageAssets.logic.oddOne['bola-outline'], label: 'lobo', style: 'outline' },
          { id: 'coiote', svg: imageAssets.logic.oddOne['bola-outline'], label: 'coiote', style: 'outline' },
          { id: 'hiena', svg: imageAssets.logic.oddOne['brinquedo-outline'], label: 'hiena', style: 'outline' }
        ],
        answer: 'hiena',
        imageType: 'svg',
        imageStyle: 'outline',
        explanation: 'Lobo e coiote são canídeos, hiena não é'
      }
    ]
  },
  visualPattern: {
    animals: [
      { 
        id: 1, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'cao-amarelo', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'gato-verde', svg: imageAssets.logic.patterns['gato-verde'], label: '' },
          { id: 'cao-amarelo2', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'gato-verde2', svg: imageAssets.logic.patterns['gato-verde'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'cao-amarelo3',
        options: [
          { id: 'cao-amarelo3', svg: imageAssets.logic.patterns['cao-amarelo'], label: 'cachorro amarelo' },
          { id: 'gato-verde3', svg: imageAssets.logic.patterns['gato-verde'], label: 'gato verde' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: cachorro amarelo → gato verde → cachorro amarelo → gato verde → ?'
      },
      { 
        id: 2, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'passaro-azul', svg: imageAssets.logic.patterns['passaro-azul'], label: '' },
          { id: 'passaro-vermelho', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' },
          { id: 'passaro-azul2', svg: imageAssets.logic.patterns['passaro-azul'], label: '' },
          { id: 'passaro-vermelho2', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'passaro-azul3',
        options: [
          { id: 'passaro-azul3', svg: imageAssets.logic.patterns['passaro-azul'], label: 'pássaro azul' },
          { id: 'passaro-vermelho3', svg: imageAssets.logic.patterns['passaro-vermelho'], label: 'pássaro vermelho' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: azul → vermelho → azul → vermelho → ?'
      },
      { 
        id: 3, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'coelho-branco', svg: imageAssets.logic.patterns['coelho-branco'], label: '' },
          { id: 'coelho-cinza', svg: imageAssets.logic.patterns['coelho-cinza'], label: '' },
          { id: 'coelho-branco2', svg: imageAssets.logic.patterns['coelho-branco'], label: '' },
          { id: 'coelho-cinza2', svg: imageAssets.logic.patterns['coelho-cinza'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'coelho-branco3',
        options: [
          { id: 'coelho-branco3', svg: imageAssets.logic.patterns['coelho-branco'], label: 'coelho branco' },
          { id: 'coelho-cinza3', svg: imageAssets.logic.patterns['coelho-cinza'], label: 'coelho cinza' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: branco → cinza → branco → cinza → ?'
      },
      { 
        id: 4, 
        type: 'pattern-image', 
        question: 'Qual animal completa a sequência?',
        items: [
          { id: 'peixe-laranja', svg: imageAssets.logic.patterns['peixe-laranja'], label: '' },
          { id: 'peixe-azul', svg: imageAssets.logic.patterns['peixe-azul'], label: '' },
          { id: 'peixe-laranja2', svg: imageAssets.logic.patterns['peixe-laranja'], label: '' },
          { id: 'peixe-azul2', svg: imageAssets.logic.patterns['peixe-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'peixe-laranja3',
        options: [
          { id: 'peixe-laranja3', svg: imageAssets.logic.patterns['peixe-laranja'], label: 'peixe laranja' },
          { id: 'peixe-azul3', svg: imageAssets.logic.patterns['peixe-azul'], label: 'peixe azul' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: laranja → azul → laranja → azul → ?'
      },
      { 
        id: 5, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'cao-amarelo', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'gato-verde', svg: imageAssets.logic.patterns['gato-verde'], label: '' },
          { id: 'cao-amarelo2', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'gato-verde3',
        options: [
          { id: 'cao-amarelo3', svg: imageAssets.logic.patterns['cao-amarelo'], label: 'cachorro' },
          { id: 'gato-verde3', svg: imageAssets.logic.patterns['gato-verde'], label: 'gato' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: cachorro → gato → cachorro → ?'
      },
      { 
        id: 6, 
        type: 'pattern-image', 
        question: 'Complete o padrão:',
        items: [
          { id: 'passaro-azul', svg: imageAssets.logic.patterns['passaro-azul'], label: '' },
          { id: 'passaro-vermelho', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' },
          { id: 'passaro-azul2', svg: imageAssets.logic.patterns['passaro-azul'], label: '' },
          { id: 'passaro-vermelho2', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' },
          { id: 'passaro-azul3', svg: imageAssets.logic.patterns['passaro-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'passaro-vermelho3',
        options: [
          { id: 'passaro-azul4', svg: imageAssets.logic.patterns['passaro-azul'], label: 'pássaro azul' },
          { id: 'passaro-vermelho3', svg: imageAssets.logic.patterns['passaro-vermelho'], label: 'pássaro vermelho' }
        ],
        imageType: 'svg',
        explanation: 'Padrão de 2 se repete: azul, vermelho, azul, vermelho, azul, ?'
      },
      { 
        id: 7, 
        type: 'pattern-image', 
        question: 'Qual animal falta?',
        items: [
          { id: 'coelho-branco', svg: imageAssets.logic.patterns['coelho-branco'], label: '' },
          { id: 'coelho-cinza', svg: imageAssets.logic.patterns['coelho-cinza'], label: '' },
          { id: 'missing', svg: null, label: '?' },
          { id: 'coelho-branco2', svg: imageAssets.logic.patterns['coelho-branco'], label: '' },
          { id: 'coelho-cinza2', svg: imageAssets.logic.patterns['coelho-cinza'], label: '' }
        ],
        answer: 'coelho-branco3',
        options: [
          { id: 'coelho-branco3', svg: imageAssets.logic.patterns['coelho-branco'], label: 'coelho branco' },
          { id: 'coelho-cinza3', svg: imageAssets.logic.patterns['coelho-cinza'], label: 'coelho cinza' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: branco, cinza, ?, branco, cinza'
      },
      { 
        id: 8, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'peixe-laranja', svg: imageAssets.logic.patterns['peixe-laranja'], label: '' },
          { id: 'peixe-azul', svg: imageAssets.logic.patterns['peixe-azul'], label: '' },
          { id: 'peixe-laranja2', svg: imageAssets.logic.patterns['peixe-laranja'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'peixe-azul3',
        options: [
          { id: 'peixe-laranja3', svg: imageAssets.logic.patterns['peixe-laranja'], label: 'peixe laranja' },
          { id: 'peixe-azul3', svg: imageAssets.logic.patterns['peixe-azul'], label: 'peixe azul' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: peixe laranja → peixe azul → peixe laranja → ?'
      },
      { 
        id: 9, 
        type: 'pattern-image', 
        question: 'Complete a sequência de animais:',
        items: [
          { id: 'cao-amarelo', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'cao-amarelo2', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'gato-verde', svg: imageAssets.logic.patterns['gato-verde'], label: '' },
          { id: 'cao-amarelo3', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'cao-amarelo4', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'gato-verde2',
        options: [
          { id: 'gato-verde2', svg: imageAssets.logic.patterns['gato-verde'], label: 'gato verde' },
          { id: 'cao-amarelo5', svg: imageAssets.logic.patterns['cao-amarelo'], label: 'cachorro amarelo' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: 2 cachorros, 1 gato, 2 cachorros, ?'
      },
      { 
        id: 10, 
        type: 'pattern-image', 
        question: 'Qual animal vem depois?',
        items: [
          { id: 'passaro-azul', svg: imageAssets.logic.patterns['passaro-azul'], label: '' },
          { id: 'passaro-vermelho', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' },
          { id: 'passaro-azul2', svg: imageAssets.logic.patterns['passaro-azul'], label: '' },
          { id: 'passaro-vermelho2', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'passaro-azul3',
        options: [
          { id: 'passaro-azul3', svg: imageAssets.logic.patterns['passaro-azul'], label: 'pássaro azul' },
          { id: 'passaro-vermelho3', svg: imageAssets.logic.patterns['passaro-vermelho'], label: 'pássaro vermelho' }
        ],
        imageType: 'svg',
        explanation: 'Padrão alternado: azul, vermelho, azul, vermelho, ?'
      },
      { 
        id: 11, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'coelho-branco', svg: imageAssets.logic.patterns['coelho-branco'], label: '' },
          { id: 'coelho-cinza', svg: imageAssets.logic.patterns['coelho-cinza'], label: '' },
          { id: 'coelho-branco2', svg: imageAssets.logic.patterns['coelho-branco'], label: '' },
          { id: 'coelho-cinza2', svg: imageAssets.logic.patterns['coelho-cinza'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'coelho-branco3',
        options: [
          { id: 'coelho-branco3', svg: imageAssets.logic.patterns['coelho-branco'], label: 'coelho branco' },
          { id: 'coelho-cinza3', svg: imageAssets.logic.patterns['coelho-cinza'], label: 'coelho cinza' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: branco, cinza, branco, cinza, ?'
      },
      { 
        id: 12, 
        type: 'pattern-image', 
        question: 'Complete com o animal correto:',
        items: [
          { id: 'peixe-azul', svg: imageAssets.logic.patterns['peixe-azul'], label: '' },
          { id: 'peixe-laranja', svg: imageAssets.logic.patterns['peixe-laranja'], label: '' },
          { id: 'peixe-azul2', svg: imageAssets.logic.patterns['peixe-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'peixe-laranja2',
        options: [
          { id: 'peixe-azul3', svg: imageAssets.logic.patterns['peixe-azul'], label: 'peixe azul' },
          { id: 'peixe-laranja2', svg: imageAssets.logic.patterns['peixe-laranja'], label: 'peixe laranja' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: azul, laranja, azul, ?'
      },
      { 
        id: 13, 
        type: 'pattern-image', 
        question: 'O que vem depois na sequência?',
        items: [
          { id: 'cao-amarelo', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'gato-verde', svg: imageAssets.logic.patterns['gato-verde'], label: '' },
          { id: 'cao-amarelo2', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'gato-verde2', svg: imageAssets.logic.patterns['gato-verde'], label: '' },
          { id: 'cao-amarelo3', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'gato-verde3',
        options: [
          { id: 'cao-amarelo4', svg: imageAssets.logic.patterns['cao-amarelo'], label: 'cachorro' },
          { id: 'gato-verde3', svg: imageAssets.logic.patterns['gato-verde'], label: 'gato' }
        ],
        imageType: 'svg',
        explanation: 'Padrão de 2: cachorro, gato, cachorro, gato, cachorro, ?'
      },
      { 
        id: 14, 
        type: 'pattern-image', 
        question: 'Qual animal completa?',
        items: [
          { id: 'passaro-vermelho', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' },
          { id: 'passaro-azul', svg: imageAssets.logic.patterns['passaro-azul'], label: '' },
          { id: 'passaro-vermelho2', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'passaro-azul2',
        options: [
          { id: 'passaro-vermelho3', svg: imageAssets.logic.patterns['passaro-vermelho'], label: 'vermelho' },
          { id: 'passaro-azul2', svg: imageAssets.logic.patterns['passaro-azul'], label: 'azul' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: vermelho, azul, vermelho, ?'
      },
      { 
        id: 15, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'coelho-cinza', svg: imageAssets.logic.patterns['coelho-cinza'], label: '' },
          { id: 'coelho-branco', svg: imageAssets.logic.patterns['coelho-branco'], label: '' },
          { id: 'coelho-cinza2', svg: imageAssets.logic.patterns['coelho-cinza'], label: '' },
          { id: 'coelho-branco2', svg: imageAssets.logic.patterns['coelho-branco'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'coelho-cinza3',
        options: [
          { id: 'coelho-cinza3', svg: imageAssets.logic.patterns['coelho-cinza'], label: 'coelho cinza' },
          { id: 'coelho-branco3', svg: imageAssets.logic.patterns['coelho-branco'], label: 'coelho branco' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: cinza, branco, cinza, branco, ?'
      },
      { 
        id: 16, 
        type: 'pattern-image', 
        question: 'Complete a sequência:',
        items: [
          { id: 'peixe-laranja', svg: imageAssets.logic.patterns['peixe-laranja'], label: '' },
          { id: 'peixe-laranja2', svg: imageAssets.logic.patterns['peixe-laranja'], label: '' },
          { id: 'peixe-azul', svg: imageAssets.logic.patterns['peixe-azul'], label: '' },
          { id: 'peixe-laranja3', svg: imageAssets.logic.patterns['peixe-laranja'], label: '' },
          { id: 'peixe-laranja4', svg: imageAssets.logic.patterns['peixe-laranja'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'peixe-azul2',
        options: [
          { id: 'peixe-azul2', svg: imageAssets.logic.patterns['peixe-azul'], label: 'peixe azul' },
          { id: 'peixe-laranja5', svg: imageAssets.logic.patterns['peixe-laranja'], label: 'peixe laranja' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: 2 laranjas, 1 azul, 2 laranjas, ?'
      },
      { 
        id: 17, 
        type: 'pattern-image', 
        question: 'Qual vem depois?',
        items: [
          { id: 'gato-verde', svg: imageAssets.logic.patterns['gato-verde'], label: '' },
          { id: 'cao-amarelo', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'gato-verde2', svg: imageAssets.logic.patterns['gato-verde'], label: '' },
          { id: 'cao-amarelo2', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'gato-verde3',
        options: [
          { id: 'gato-verde3', svg: imageAssets.logic.patterns['gato-verde'], label: 'gato verde' },
          { id: 'cao-amarelo3', svg: imageAssets.logic.patterns['cao-amarelo'], label: 'cachorro amarelo' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: gato, cachorro, gato, cachorro, ?'
      },
      { 
        id: 18, 
        type: 'pattern-image', 
        question: 'O que falta?',
        items: [
          { id: 'passaro-azul', svg: imageAssets.logic.patterns['passaro-azul'], label: '' },
          { id: 'passaro-vermelho', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' },
          { id: 'missing', svg: null, label: '?' },
          { id: 'passaro-azul2', svg: imageAssets.logic.patterns['passaro-azul'], label: '' },
          { id: 'passaro-vermelho2', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' }
        ],
        answer: 'passaro-azul3',
        options: [
          { id: 'passaro-azul3', svg: imageAssets.logic.patterns['passaro-azul'], label: 'pássaro azul' },
          { id: 'passaro-vermelho3', svg: imageAssets.logic.patterns['passaro-vermelho'], label: 'pássaro vermelho' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: azul, vermelho, ?, azul, vermelho'
      },
      { 
        id: 19, 
        type: 'pattern-image', 
        question: 'Complete o padrão de animais:',
        items: [
          { id: 'coelho-branco', svg: imageAssets.logic.patterns['coelho-branco'], label: '' },
          { id: 'coelho-branco2', svg: imageAssets.logic.patterns['coelho-branco'], label: '' },
          { id: 'coelho-cinza', svg: imageAssets.logic.patterns['coelho-cinza'], label: '' },
          { id: 'coelho-branco3', svg: imageAssets.logic.patterns['coelho-branco'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'coelho-branco4',
        options: [
          { id: 'coelho-branco4', svg: imageAssets.logic.patterns['coelho-branco'], label: 'coelho branco' },
          { id: 'coelho-cinza2', svg: imageAssets.logic.patterns['coelho-cinza'], label: 'coelho cinza' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: 2 brancos, 1 cinza, 2 brancos, ?'
      },
      { 
        id: 20, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'peixe-azul', svg: imageAssets.logic.patterns['peixe-azul'], label: '' },
          { id: 'peixe-laranja', svg: imageAssets.logic.patterns['peixe-laranja'], label: '' },
          { id: 'peixe-azul2', svg: imageAssets.logic.patterns['peixe-azul'], label: '' },
          { id: 'peixe-laranja2', svg: imageAssets.logic.patterns['peixe-laranja'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'peixe-azul3',
        options: [
          { id: 'peixe-azul3', svg: imageAssets.logic.patterns['peixe-azul'], label: 'peixe azul' },
          { id: 'peixe-laranja3', svg: imageAssets.logic.patterns['peixe-laranja'], label: 'peixe laranja' }
        ],
        imageType: 'svg',
        explanation: 'Padrão alternado: azul, laranja, azul, laranja, ?'
      },
      { 
        id: 21, 
        type: 'pattern-image', 
        question: 'Qual animal completa?',
        items: [
          { id: 'cao-amarelo', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'gato-verde', svg: imageAssets.logic.patterns['gato-verde'], label: '' },
          { id: 'cao-amarelo2', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'gato-verde2',
        options: [
          { id: 'cao-amarelo3', svg: imageAssets.logic.patterns['cao-amarelo'], label: 'cachorro' },
          { id: 'gato-verde2', svg: imageAssets.logic.patterns['gato-verde'], label: 'gato' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: cachorro, gato, cachorro, ?'
      },
      { 
        id: 22, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'passaro-vermelho', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' },
          { id: 'passaro-vermelho2', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' },
          { id: 'passaro-azul', svg: imageAssets.logic.patterns['passaro-azul'], label: '' },
          { id: 'passaro-vermelho3', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' },
          { id: 'passaro-vermelho4', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'passaro-azul2',
        options: [
          { id: 'passaro-azul2', svg: imageAssets.logic.patterns['passaro-azul'], label: 'pássaro azul' },
          { id: 'passaro-vermelho5', svg: imageAssets.logic.patterns['passaro-vermelho'], label: 'pássaro vermelho' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: 2 vermelhos, 1 azul, 2 vermelhos, ?'
      },
      { 
        id: 23, 
        type: 'pattern-image', 
        question: 'Complete:',
        items: [
          { id: 'coelho-cinza', svg: imageAssets.logic.patterns['coelho-cinza'], label: '' },
          { id: 'coelho-branco', svg: imageAssets.logic.patterns['coelho-branco'], label: '' },
          { id: 'coelho-cinza2', svg: imageAssets.logic.patterns['coelho-cinza'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'coelho-branco2',
        options: [
          { id: 'coelho-cinza3', svg: imageAssets.logic.patterns['coelho-cinza'], label: 'cinza' },
          { id: 'coelho-branco2', svg: imageAssets.logic.patterns['coelho-branco'], label: 'branco' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: cinza, branco, cinza, ?'
      },
      { 
        id: 24, 
        type: 'pattern-image', 
        question: 'Qual vem depois?',
        items: [
          { id: 'peixe-laranja', svg: imageAssets.logic.patterns['peixe-laranja'], label: '' },
          { id: 'peixe-azul', svg: imageAssets.logic.patterns['peixe-azul'], label: '' },
          { id: 'peixe-laranja2', svg: imageAssets.logic.patterns['peixe-laranja'], label: '' },
          { id: 'peixe-azul2', svg: imageAssets.logic.patterns['peixe-azul'], label: '' },
          { id: 'peixe-laranja3', svg: imageAssets.logic.patterns['peixe-laranja'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'peixe-azul3',
        options: [
          { id: 'peixe-laranja4', svg: imageAssets.logic.patterns['peixe-laranja'], label: 'peixe laranja' },
          { id: 'peixe-azul3', svg: imageAssets.logic.patterns['peixe-azul'], label: 'peixe azul' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: laranja, azul, laranja, azul, laranja, ?'
      },
      { 
        id: 25, 
        type: 'pattern-image', 
        question: 'O que falta na sequência?',
        items: [
          { id: 'gato-verde', svg: imageAssets.logic.patterns['gato-verde'], label: '' },
          { id: 'cao-amarelo', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'missing', svg: null, label: '?' },
          { id: 'gato-verde2', svg: imageAssets.logic.patterns['gato-verde'], label: '' },
          { id: 'cao-amarelo2', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' }
        ],
        answer: 'gato-verde3',
        options: [
          { id: 'gato-verde3', svg: imageAssets.logic.patterns['gato-verde'], label: 'gato verde' },
          { id: 'cao-amarelo3', svg: imageAssets.logic.patterns['cao-amarelo'], label: 'cachorro amarelo' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: gato, cachorro, ?, gato, cachorro'
      },
      { 
        id: 26, 
        type: 'pattern-image', 
        question: 'Complete o padrão:',
        items: [
          { id: 'passaro-azul', svg: imageAssets.logic.patterns['passaro-azul'], label: '' },
          { id: 'passaro-azul2', svg: imageAssets.logic.patterns['passaro-azul'], label: '' },
          { id: 'passaro-vermelho', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' },
          { id: 'passaro-azul3', svg: imageAssets.logic.patterns['passaro-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'passaro-azul4',
        options: [
          { id: 'passaro-azul4', svg: imageAssets.logic.patterns['passaro-azul'], label: 'pássaro azul' },
          { id: 'passaro-vermelho2', svg: imageAssets.logic.patterns['passaro-vermelho'], label: 'pássaro vermelho' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: 2 azuis, 1 vermelho, 2 azuis, ?'
      },
      { 
        id: 27, 
        type: 'pattern-image', 
        question: 'Qual animal vem depois?',
        items: [
          { id: 'coelho-branco', svg: imageAssets.logic.patterns['coelho-branco'], label: '' },
          { id: 'coelho-cinza', svg: imageAssets.logic.patterns['coelho-cinza'], label: '' },
          { id: 'coelho-branco2', svg: imageAssets.logic.patterns['coelho-branco'], label: '' },
          { id: 'coelho-cinza2', svg: imageAssets.logic.patterns['coelho-cinza'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'coelho-branco3',
        options: [
          { id: 'coelho-branco3', svg: imageAssets.logic.patterns['coelho-branco'], label: 'coelho branco' },
          { id: 'coelho-cinza3', svg: imageAssets.logic.patterns['coelho-cinza'], label: 'coelho cinza' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: branco, cinza, branco, cinza, ?'
      },
      { 
        id: 28, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'peixe-azul', svg: imageAssets.logic.patterns['peixe-azul'], label: '' },
          { id: 'peixe-laranja', svg: imageAssets.logic.patterns['peixe-laranja'], label: '' },
          { id: 'peixe-azul2', svg: imageAssets.logic.patterns['peixe-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'peixe-laranja2',
        options: [
          { id: 'peixe-azul3', svg: imageAssets.logic.patterns['peixe-azul'], label: 'peixe azul' },
          { id: 'peixe-laranja2', svg: imageAssets.logic.patterns['peixe-laranja'], label: 'peixe laranja' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: azul, laranja, azul, ?'
      },
      { 
        id: 29, 
        type: 'pattern-image', 
        question: 'Complete com o animal correto:',
        items: [
          { id: 'cao-amarelo', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'cao-amarelo2', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'gato-verde', svg: imageAssets.logic.patterns['gato-verde'], label: '' },
          { id: 'cao-amarelo3', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'cao-amarelo4', svg: imageAssets.logic.patterns['cao-amarelo'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'gato-verde2',
        options: [
          { id: 'gato-verde2', svg: imageAssets.logic.patterns['gato-verde'], label: 'gato verde' },
          { id: 'cao-amarelo5', svg: imageAssets.logic.patterns['cao-amarelo'], label: 'cachorro amarelo' }
        ],
        imageType: 'svg',
        explanation: 'Padrão: 2 cachorros, 1 gato, 2 cachorros, ?'
      },
      { 
        id: 30, 
        type: 'pattern-image', 
        question: 'Qual vem depois?',
        items: [
          { id: 'passaro-vermelho', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' },
          { id: 'passaro-azul', svg: imageAssets.logic.patterns['passaro-azul'], label: '' },
          { id: 'passaro-vermelho2', svg: imageAssets.logic.patterns['passaro-vermelho'], label: '' },
          { id: 'passaro-azul2', svg: imageAssets.logic.patterns['passaro-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'passaro-vermelho3',
        options: [
          { id: 'passaro-vermelho3', svg: imageAssets.logic.patterns['passaro-vermelho'], label: 'pássaro vermelho' },
          { id: 'passaro-azul3', svg: imageAssets.logic.patterns['passaro-azul'], label: 'pássaro azul' }
        ],
        imageType: 'svg',
        explanation: 'Padrão alternado: vermelho, azul, vermelho, azul, ?'
      }
    ],
    shapes: [
      { 
        id: 1, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'circulo-vermelho', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'quadrado-azul', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'circulo-vermelho2', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'quadrado-azul2', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'circulo-vermelho3',
        options: [
          { id: 'circulo-vermelho3', svg: imageAssets.logic.patterns['circulo-vermelho'], label: 'círculo vermelho' },
          { id: 'quadrado-azul3', svg: imageAssets.logic.patterns['quadrado-azul'], label: 'quadrado azul' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: círculo → quadrado → círculo → quadrado → ?'
      },
      { 
        id: 2, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'triangulo-amarelo', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'estrela-azul', svg: imageAssets.logic.patterns['estrela-azul'], label: '' },
          { id: 'triangulo-amarelo2', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'estrela-azul2', svg: imageAssets.logic.patterns['estrela-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'triangulo-amarelo3',
        options: [
          { id: 'triangulo-amarelo3', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: 'triângulo amarelo' },
          { id: 'estrela-azul3', svg: imageAssets.logic.patterns['estrela-azul'], label: 'estrela azul' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: triângulo → estrela → triângulo → estrela → ?'
      },
      { 
        id: 3, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'coracao-rosa', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'coracao-vermelho', svg: imageAssets.logic.patterns['coracao-vermelho'], label: '' },
          { id: 'coracao-rosa2', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'coracao-vermelho2', svg: imageAssets.logic.patterns['coracao-vermelho'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'coracao-rosa3',
        options: [
          { id: 'coracao-rosa3', svg: imageAssets.logic.patterns['coracao-rosa'], label: 'coração rosa' },
          { id: 'coracao-vermelho3', svg: imageAssets.logic.patterns['coracao-vermelho'], label: 'coração vermelho' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: rosa → vermelho → rosa → vermelho → ?'
      },
      { 
        id: 4, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'circulo-vermelho', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'quadrado-azul', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'circulo-vermelho2', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'quadrado-azul2',
        options: [
          { id: 'circulo-vermelho3', svg: imageAssets.logic.patterns['circulo-vermelho'], label: 'círculo vermelho' },
          { id: 'quadrado-azul2', svg: imageAssets.logic.patterns['quadrado-azul'], label: 'quadrado azul' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: círculo → quadrado → círculo → ?'
      },
      { 
        id: 5, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'triangulo-amarelo', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'triangulo-amarelo2', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'triangulo-amarelo3', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'triangulo-amarelo4',
        options: [
          { id: 'triangulo-amarelo4', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: 'triângulo amarelo' },
          { id: 'quadrado-azul', svg: imageAssets.logic.patterns['quadrado-azul'], label: 'quadrado azul' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete 3 vezes, continua o mesmo'
      },
      { 
        id: 6, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'coracao-rosa', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'coracao-rosa2', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'coracao-vermelho', svg: imageAssets.logic.patterns['coracao-vermelho'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'coracao-vermelho2',
        options: [
          { id: 'coracao-rosa3', svg: imageAssets.logic.patterns['coracao-rosa'], label: 'coração rosa' },
          { id: 'coracao-vermelho2', svg: imageAssets.logic.patterns['coracao-vermelho'], label: 'coração vermelho' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: rosa → rosa → vermelho → ?'
      },
      { 
        id: 7, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'circulo-vermelho', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'circulo-vermelho2', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'quadrado-azul', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'quadrado-azul2',
        options: [
          { id: 'circulo-vermelho3', svg: imageAssets.logic.patterns['circulo-vermelho'], label: 'círculo vermelho' },
          { id: 'quadrado-azul2', svg: imageAssets.logic.patterns['quadrado-azul'], label: 'quadrado azul' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: círculo → círculo → quadrado → ?'
      },
      { 
        id: 8, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'triangulo-amarelo', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'coracao-rosa', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'triangulo-amarelo2', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'coracao-rosa2',
        options: [
          { id: 'triangulo-amarelo3', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: 'triângulo amarelo' },
          { id: 'coracao-rosa2', svg: imageAssets.logic.patterns['coracao-rosa'], label: 'coração rosa' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: triângulo → coração → triângulo → ?'
      },
      { 
        id: 9, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'estrela-azul', svg: imageAssets.logic.patterns['estrela-azul'], label: '' },
          { id: 'estrela-azul2', svg: imageAssets.logic.patterns['estrela-azul'], label: '' },
          { id: 'estrela-azul3', svg: imageAssets.logic.patterns['estrela-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'estrela-azul4',
        options: [
          { id: 'estrela-azul4', svg: imageAssets.logic.patterns['estrela-azul'], label: 'estrela azul' },
          { id: 'circulo-vermelho', svg: imageAssets.logic.patterns['circulo-vermelho'], label: 'círculo vermelho' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete 3 vezes, continua o mesmo'
      },
      { 
        id: 10, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'quadrado-azul', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'triangulo-amarelo', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'quadrado-azul2', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'triangulo-amarelo2',
        options: [
          { id: 'quadrado-azul3', svg: imageAssets.logic.patterns['quadrado-azul'], label: 'quadrado azul' },
          { id: 'triangulo-amarelo2', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: 'triângulo amarelo' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: quadrado → triângulo → quadrado → ?'
      },
      { 
        id: 11, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'coracao-vermelho', svg: imageAssets.logic.patterns['coracao-vermelho'], label: '' },
          { id: 'coracao-vermelho2', svg: imageAssets.logic.patterns['coracao-vermelho'], label: '' },
          { id: 'coracao-vermelho3', svg: imageAssets.logic.patterns['coracao-vermelho'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'coracao-vermelho4',
        options: [
          { id: 'coracao-vermelho4', svg: imageAssets.logic.patterns['coracao-vermelho'], label: 'coração vermelho' },
          { id: 'coracao-rosa', svg: imageAssets.logic.patterns['coracao-rosa'], label: 'coração rosa' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete 3 vezes, continua o mesmo'
      },
      { 
        id: 12, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'circulo-vermelho', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'triangulo-amarelo', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'coracao-rosa', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'estrela-azul',
        options: [
          { id: 'estrela-azul', svg: imageAssets.logic.patterns['estrela-azul'], label: 'estrela azul' },
          { id: 'quadrado-azul', svg: imageAssets.logic.patterns['quadrado-azul'], label: 'quadrado azul' }
        ],
        imageType: 'svg',
        explanation: 'Sequência de formas diferentes, seguiria com mais uma'
      },
      { 
        id: 13, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'quadrado-azul', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'quadrado-azul2', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'circulo-vermelho', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'circulo-vermelho2',
        options: [
          { id: 'quadrado-azul3', svg: imageAssets.logic.patterns['quadrado-azul'], label: 'quadrado azul' },
          { id: 'circulo-vermelho2', svg: imageAssets.logic.patterns['circulo-vermelho'], label: 'círculo vermelho' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: quadrado → quadrado → círculo → ?'
      },
      { 
        id: 14, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'triangulo-amarelo', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'triangulo-amarelo2', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'coracao-rosa', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'coracao-rosa2',
        options: [
          { id: 'triangulo-amarelo3', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: 'triângulo amarelo' },
          { id: 'coracao-rosa2', svg: imageAssets.logic.patterns['coracao-rosa'], label: 'coração rosa' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: triângulo → triângulo → coração → ?'
      },
      { 
        id: 15, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'estrela-azul', svg: imageAssets.logic.patterns['estrela-azul'], label: '' },
          { id: 'coracao-rosa', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'estrela-azul2', svg: imageAssets.logic.patterns['estrela-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'coracao-rosa2',
        options: [
          { id: 'estrela-azul3', svg: imageAssets.logic.patterns['estrela-azul'], label: 'estrela azul' },
          { id: 'coracao-rosa2', svg: imageAssets.logic.patterns['coracao-rosa'], label: 'coração rosa' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: estrela → coração → estrela → ?'
      },
      { 
        id: 16, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'coracao-vermelho', svg: imageAssets.logic.patterns['coracao-vermelho'], label: '' },
          { id: 'triangulo-amarelo', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'coracao-vermelho2', svg: imageAssets.logic.patterns['coracao-vermelho'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'triangulo-amarelo2',
        options: [
          { id: 'coracao-vermelho3', svg: imageAssets.logic.patterns['coracao-vermelho'], label: 'coração vermelho' },
          { id: 'triangulo-amarelo2', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: 'triângulo amarelo' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: coração → triângulo → coração → ?'
      },
      { 
        id: 17, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'circulo-vermelho', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'coracao-rosa', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'circulo-vermelho2', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'coracao-rosa2', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'circulo-vermelho3',
        options: [
          { id: 'circulo-vermelho3', svg: imageAssets.logic.patterns['circulo-vermelho'], label: 'círculo vermelho' },
          { id: 'coracao-rosa3', svg: imageAssets.logic.patterns['coracao-rosa'], label: 'coração rosa' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: círculo → coração → círculo → coração → ?'
      },
      { 
        id: 18, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'quadrado-azul', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'estrela-azul', svg: imageAssets.logic.patterns['estrela-azul'], label: '' },
          { id: 'quadrado-azul2', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'estrela-azul2',
        options: [
          { id: 'quadrado-azul3', svg: imageAssets.logic.patterns['quadrado-azul'], label: 'quadrado azul' },
          { id: 'estrela-azul2', svg: imageAssets.logic.patterns['estrela-azul'], label: 'estrela azul' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: quadrado → estrela → quadrado → ?'
      },
      { 
        id: 19, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'triangulo-amarelo', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'quadrado-azul', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'triangulo-amarelo2', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'quadrado-azul2', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'triangulo-amarelo3',
        options: [
          { id: 'triangulo-amarelo3', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: 'triângulo amarelo' },
          { id: 'circulo-vermelho', svg: imageAssets.logic.patterns['circulo-vermelho'], label: 'círculo vermelho' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: triângulo → quadrado → triângulo → quadrado → ?'
      },
      { 
        id: 20, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'coracao-rosa', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'circulo-vermelho', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'coracao-rosa2', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'circulo-vermelho2', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'coracao-rosa3',
        options: [
          { id: 'coracao-rosa3', svg: imageAssets.logic.patterns['coracao-rosa'], label: 'coração rosa' },
          { id: 'coracao-vermelho', svg: imageAssets.logic.patterns['coracao-vermelho'], label: 'coração vermelho' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: coração-rosa → círculo → coração-rosa → círculo → ?'
      },
      { 
        id: 21, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'circulo-vermelho', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'circulo-vermelho2', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'triangulo-amarelo', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'triangulo-amarelo2',
        options: [
          { id: 'triangulo-amarelo2', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: 'triângulo amarelo' },
          { id: 'quadrado-azul', svg: imageAssets.logic.patterns['quadrado-azul'], label: 'quadrado azul' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: círculo → círculo → triângulo → ?'
      },
      { 
        id: 22, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'estrela-azul', svg: imageAssets.logic.patterns['estrela-azul'], label: '' },
          { id: 'triangulo-amarelo', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'quadrado-azul', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'circulo-vermelho',
        options: [
          { id: 'circulo-vermelho', svg: imageAssets.logic.patterns['circulo-vermelho'], label: 'círculo vermelho' },
          { id: 'coracao-rosa', svg: imageAssets.logic.patterns['coracao-rosa'], label: 'coração rosa' }
        ],
        imageType: 'svg',
        explanation: 'Sequência: estrela → triângulo → quadrado → ?'
      },
      { 
        id: 23, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'coracao-vermelho', svg: imageAssets.logic.patterns['coracao-vermelho'], label: '' },
          { id: 'coracao-vermelho2', svg: imageAssets.logic.patterns['coracao-vermelho'], label: '' },
          { id: 'coracao-vermelho3', svg: imageAssets.logic.patterns['coracao-vermelho'], label: '' },
          { id: 'coracao-vermelho4', svg: imageAssets.logic.patterns['coracao-vermelho'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'coracao-vermelho5',
        options: [
          { id: 'coracao-vermelho5', svg: imageAssets.logic.patterns['coracao-vermelho'], label: 'coração vermelho' },
          { id: 'circulo-vermelho', svg: imageAssets.logic.patterns['circulo-vermelho'], label: 'círculo vermelho' }
        ],
        imageType: 'svg',
        explanation: 'Padrão se repete 4 vezes, continua o mesmo'
      },
      { 
        id: 24, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'triangulo-amarelo', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'coracao-rosa', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'triangulo-amarelo2', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'coracao-rosa2', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'triangulo-amarelo3',
        options: [
          { id: 'triangulo-amarelo3', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: 'triângulo amarelo' },
          { id: 'estrela-azul', svg: imageAssets.logic.patterns['estrela-azul'], label: 'estrela azul' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: triângulo → coração → triângulo → coração → ?'
      },
      { 
        id: 25, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'quadrado-azul', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'coracao-rosa', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'coracao-rosa2', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'quadrado-azul2',
        options: [
          { id: 'quadrado-azul2', svg: imageAssets.logic.patterns['quadrado-azul'], label: 'quadrado azul' },
          { id: 'triangulo-amarelo', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: 'triângulo amarelo' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: quadrado → coração → coração → ?'
      },
      { 
        id: 26, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'circulo-vermelho', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'estrela-azul', svg: imageAssets.logic.patterns['estrela-azul'], label: '' },
          { id: 'circulo-vermelho2', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'estrela-azul2', svg: imageAssets.logic.patterns['estrela-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'circulo-vermelho3',
        options: [
          { id: 'circulo-vermelho3', svg: imageAssets.logic.patterns['circulo-vermelho'], label: 'círculo vermelho' },
          { id: 'coracao-rosa', svg: imageAssets.logic.patterns['coracao-rosa'], label: 'coração rosa' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: círculo → estrela → círculo → estrela → ?'
      },
      { 
        id: 27, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'coracao-rosa', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'triangulo-amarelo', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'triangulo-amarelo2', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'coracao-rosa2',
        options: [
          { id: 'coracao-rosa2', svg: imageAssets.logic.patterns['coracao-rosa'], label: 'coração rosa' },
          { id: 'quadrado-azul', svg: imageAssets.logic.patterns['quadrado-azul'], label: 'quadrado azul' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: coração → triângulo → triângulo → ?'
      },
      { 
        id: 28, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'quadrado-azul', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'quadrado-azul2', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'coracao-vermelho', svg: imageAssets.logic.patterns['coracao-vermelho'], label: '' },
          { id: 'coracao-vermelho2', svg: imageAssets.logic.patterns['coracao-vermelho'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'quadrado-azul3',
        options: [
          { id: 'quadrado-azul3', svg: imageAssets.logic.patterns['quadrado-azul'], label: 'quadrado azul' },
          { id: 'triangulo-amarelo', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: 'triângulo amarelo' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: quadrado → quadrado → coração → coração → ?'
      },
      { 
        id: 29, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'triangulo-amarelo', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'circulo-vermelho', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'triangulo-amarelo2', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: '' },
          { id: 'circulo-vermelho2', svg: imageAssets.logic.patterns['circulo-vermelho'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'triangulo-amarelo3',
        options: [
          { id: 'triangulo-amarelo3', svg: imageAssets.logic.patterns['triangulo-amarelo'], label: 'triângulo amarelo' },
          { id: 'coracao-rosa', svg: imageAssets.logic.patterns['coracao-rosa'], label: 'coração rosa' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: triângulo → círculo → triângulo → círculo → ?'
      },
      { 
        id: 30, 
        type: 'pattern-image', 
        question: 'O que vem depois?',
        items: [
          { id: 'coracao-rosa', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'coracao-rosa2', svg: imageAssets.logic.patterns['coracao-rosa'], label: '' },
          { id: 'quadrado-azul', svg: imageAssets.logic.patterns['quadrado-azul'], label: '' },
          { id: 'missing', svg: null, label: '?' }
        ],
        answer: 'quadrado-azul2',
        options: [
          { id: 'coracao-rosa3', svg: imageAssets.logic.patterns['coracao-rosa'], label: 'coração rosa' },
          { id: 'quadrado-azul2', svg: imageAssets.logic.patterns['quadrado-azul'], label: 'quadrado azul' }
        ],
        imageType: 'svg',
        explanation: 'O padrão se repete: coração → coração → quadrado → ?'
      }
    ]
  }
};

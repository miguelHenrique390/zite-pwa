// Dados iniciais padrões
const animaisPadrao = [
  { nome: "Lobo-Guará", cientifico: "Chrysocyon brachyurus", descricao: "O maior canídeo da América do Sul...", imagem: "images/lobo.jpg", som: "sounds/lobo.mp3" },
  { nome: "Cucaburra", cientifico: "Dacelo novaeguineae", descricao: "Uma ave nativa da Austrália famosa por...", imagem: "images/cucaburra.jpg", som: "sounds/cucaburra.mp3" },
  { nome: "Baleia-Jubarte", cientifico: "Megaptera novaeangliae", descricao: "Conhecida por seus saltos espetaculares...", imagem: "images/jubarte.jpg", som: "sounds/jubarte.mp3" },
  { nome: "Axolote", cientifico: "Ambystoma mexicanum", descricao: "Uma espécie de salamandra que não se desenvolve...", imagem: "images/axolote.jpg", som: "sounds/axolote.mp3" }
];

const container = document.getElementById('app-container');

// Função para desenhar o card na tela
function renderizarCard(animal) {
  const card = document.createElement('div');
  card.className = 'animal-card';
  card.innerHTML = `
    <img src="${animal.imagem}" alt="${animal.nome}" class="animal-img">
    <div class="animal-info">
      <h2>${animal.nome}</h2>
      <div class="scientific">${animal.cientifico}</div>
      <p>${animal.descricao}</p>
      <button class="sound-btn" onclick="tocarSom('${animal.som}')">🔊 Ouvir Som</button>
    </div>
  `;
  container.appendChild(card);
}

// Inicializa renderizando os padrões
animaisPadrao.forEach(renderizarCard);

// Busca os animais adicionados pelo usuário na IndexedDB
const request = indexedDB.open("FaunaDB", 1);
request.onupgradeneeded = (e) => {
  e.target.result.createObjectStore("animais", { keyPath: "id", autoIncrement: true });
};
request.onsuccess = (e) => {
  const db = e.target.result;
  const transaction = db.transaction(["animais"], "readonly");
  const store = transaction.objectStore("animais");
  
  store.getAll().onsuccess = (event) => {
    const animaisCustomizados = event.target.result;
    animaisCustomizados.forEach(renderizarCard); // Renderiza os novos animais
  };
};

// Player de som integrado
let audioAtual = null;
function tocarSom(caminhoSom) {
  if (audioAtual) audioAtual.pause();
  audioAtual = new Audio(caminhoSom);
  audioAtual.play();
}

// Registro do SW
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js');
  });
}
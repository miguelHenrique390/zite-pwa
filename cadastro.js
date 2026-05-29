const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('imagem-input');
const previewImg = document.getElementById('preview-img');
let imagemBase64 = '';
let somBase64 = '';

// Abrir seletor de arquivos ao clicar na área
dropZone.addEventListener('click', () => fileInput.click());

// Efeito visual ao arrastar o arquivo por cima
dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.classList.add('hover');
});

dropZone.addEventListener('dragleave', () => dropZone.classList.remove('hover'));

dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.classList.remove('hover');
  const files = e.dataTransfer.files;
  if (files.length > 0) {
    processarImagem(files[0]);
  }
});

fileInput.addEventListener('change', (e) => {
  if (e.target.files.length > 0) {
    processarImagem(e.target.files[0]);
  }
});

// Converte a imagem para Base64 e mostra o Preview
function processarImagem(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    imagemBase64 = e.target.result;
    previewImg.src = imagemBase64;
    previewImg.style.display = 'block';
    dropZone.querySelector('p').innerText = "Imagem carregada com sucesso!";
  };
  reader.readAsDataURL(file);
}

// Processar o arquivo de áudio quando selecionado
document.getElementById('som').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (event) => {
      somBase64 = event.target.result;
    };
    reader.readAsDataURL(file);
  }
});

// Salvar no Banco de Dados IndexedDB ao enviar o formulário


document.getElementById('animal-form').addEventListener('submit', (e) => {
  e.preventDefault();

  // NOVA VALIDAÇÃO: Verifica se o usuário colocou a imagem
  if (!imagemBase64) {
    alert("Por favor, adicione uma imagem para o animal!");
    return; // Para a execução aqui e não salva no banco
  }

  const novoAnimal = {
    nome: document.getElementById('nome').value,
    cientifico: document.getElementById('cientifico').value,
    descricao: document.getElementById('descricao').value,
    imagem: imagemBase64,
    som: somBase64
  };

  const request = indexedDB.open("FaunaDB", 1);
  // ...

  request.onupgradeneeded = (event) => {
    const db = event.target.result;
    db.createObjectStore("animais", { keyPath: "id", autoIncrement: true });
  };

  request.onsuccess = (event) => {
    const db = event.target.result;
    const transaction = db.transaction(["animais"], "readwrite");
    const store = transaction.objectStore("animais");
    
    store.add(novoAnimal);

    transaction.oncomplete = () => {
      alert("Animal adicionado com sucesso!");
      window.location.href = "index.html"; // Redireciona de volta
    };
  };
});
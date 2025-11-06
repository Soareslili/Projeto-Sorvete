// Seleciona botões
const btnNext = document.querySelector('.next');
const btnBack = document.querySelector('.back');

// Seleciona container e lista
const container = document.querySelector('.container');
const list = document.querySelector('.container .list');

// Função para mover os slides
function moveItem(direction) {
  const items = document.querySelectorAll('.list .list-item');

  // Remove 'active' de todos
  items.forEach(item => item.classList.remove('active'));

  if (direction === 'next') {
    list.appendChild(items[0]); // Move o primeiro pro final
  } else {
    list.prepend(items[items.length - 1]); // Move o último pro início
  }

  // Garante que o novo primeiro fique ativo
  list.querySelector('.list-item').classList.add('active');
}

// Ativa o primeiro item ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
  const first = document.querySelector('.list .list-item');
  if (first) first.classList.add('active');
});

// Botões
btnNext.onclick = () => moveItem('next');
btnBack.onclick = () => moveItem('back');

const header = document.querySelector("header");

function updateHeaderColor() {
  const activeSlide = document.querySelector(".list-item.active");
  if (activeSlide) {
    const bgColor = getComputedStyle(activeSlide).getPropertyValue("--background");
    header.style.backgroundColor = bgColor;
  }
}

// Atualiza o header toda vez que mudar o slide
btnNext.onclick = () => {
  moveItem("next");
  updateHeaderColor();
};

btnBack.onclick = () => {
  moveItem("back");
  updateHeaderColor();
};

// Atualiza também quando a página carrega
window.addEventListener("load", updateHeaderColor);


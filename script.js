// ==========================================================================
// CONFIGURAÇÃO DOS MOMENTOS
// ==========================================================================
const momentos = [
  {
    foto: "./img/img3.jpg",
    legenda: "O dia em que nossos caminhos se cruzaram pela primeira vez...",
  },
  {
    foto: "./img/img2.jpg",
    legenda: "E cada segundo do seu lado virou meu momento favorito do dia.",
  },
  {
    foto: "./img/img1.png",
    legenda: "Foi aí que percebi que quero você para sempre.",
  },
];

// Elementos das telas
const tela1 = document.getElementById("tela1");
const tela2 = document.getElementById("tela2");
const tela3 = document.getElementById("tela3");
const tela4 = document.getElementById("tela4");

const musica = document.getElementById("musica");
let musicaIniciada = false;

// ==========================================================================
// TELA 1
// ==========================================================================
let progresso = 0;
const fillElement = document.getElementById("fill");

window.addEventListener("keydown", function (e) {
  if (e.code === "Space" && tela1.classList.contains("active")) {
    e.preventDefault();

    if (progresso < 100) {
      progresso += 5;
      fillElement.style.width = progresso + "%";

      if (progresso >= 100) {
        setTimeout(() => {
          trocarTela(tela1, tela2);
        }, 200);
      }
    }
  }
});

// ==========================================================================
// TELA 2
// ==========================================================================
const slider = document.getElementById("linhaTempo");
const fotoElement = document.getElementById("foto");
const legendaElement = document.getElementById("legenda");
const instrucaoElement = document.getElementById("instrucao");

slider.max = momentos.length - 1;

// 🔥 CARREGA PRIMEIRA IMAGEM AUTOMATICAMENTE
fotoElement.src = momentos[0].foto;
legendaElement.innerText = momentos[0].legenda;

slider.addEventListener("input", function () {
  const index = this.value;

  fotoElement.src = momentos[index].foto;
  legendaElement.innerText = momentos[index].legenda;

  if (index == momentos.length - 1) {
    instrucaoElement.innerHTML =
      "<strong>Aperte ENTER para continuar...</strong>";
    instrucaoElement.style.color = "#d63384";
  } else {
    instrucaoElement.innerText = "Arraste para navegar pela nossa história";
    instrucaoElement.style.color = "#888";
  }
});

window.addEventListener("keydown", function (e) {
  if (
    e.code === "Enter" &&
    tela2.classList.contains("active") &&
    slider.value == momentos.length - 1
  ) {
    e.preventDefault();
    trocarTela(tela2, tela3);
  }
});

// ==========================================================================
// TELA 3
// ==========================================================================
const btnSim = document.getElementById("btnSim");
const btnNao = document.getElementById("btnNao");

function fugirBotao() {
  const x = Math.random() * 280 - 140;
  const y = Math.random() * 160 - 80;
  btnNao.style.transform = `translate(${x}px, ${y}px)`;
}

btnNao.addEventListener("mouseover", fugirBotao);
btnNao.addEventListener("touchstart", function (e) {
  e.preventDefault();
  fugirBotao();
});

btnSim.addEventListener("click", function () {
  trocarTela(tela3, tela4);
});

// ==========================================================================
// FUNÇÃO DE TROCA DE TELA
// ==========================================================================
function trocarTela(telaAntiga, telaNova) {
  telaAntiga.classList.remove("active");
  telaNova.classList.add("active");
}

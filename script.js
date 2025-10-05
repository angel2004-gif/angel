// Efeito de digitação no título
const texto = "Ângel Rafael - Desenvolvedor Front-End";
const typewriter = document.getElementById('typewriter');
let i = 0;

function digitar() {
  if (i < texto.length) {
    typewriter.innerHTML += texto.charAt(i);
    i++;
    setTimeout(digitar, 100);
  }
}
digitar();

// Scroll reveal simples
function reveal() {
  const elements = document.querySelectorAll(".reveal");
  elements.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 150;
    if (elementTop < windowHeight - revealPoint) el.classList.add("active");
  });
}
window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// Formulário com feedback simples
document.getElementById('form-contato').addEventListener('submit', function(e) {
  e.preventDefault();
  const mensagemSucesso = document.getElementById('mensagem-sucesso');
  mensagemSucesso.classList.remove('oculto');
  this.reset();
  setTimeout(() => mensagemSucesso.classList.add('oculto'), 4000);
});

// Calculadora simples
function calcular() {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const operador = document.getElementById("operador").value;
  let resultado;

  if (isNaN(num1) || isNaN(num2)) {
    resultado = "Digite números válidos.";
  } else {
    switch (operador) {
      case "+": resultado = num1 + num2; break;
      case "-": resultado = num1 - num2; break;
      case "*": resultado = num1 * num2; break;
      case "/": resultado = num2 !== 0 ? num1 / num2 : "Divisão por zero!"; break;
      default: resultado = "Operador inválido.";
    }
  }
  document.getElementById("resultado").textContent = "Resultado: " + resultado;
}
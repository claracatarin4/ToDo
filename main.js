import BotaoConclui from "./components/concluirTarefa.js";
import DeletarTarefa from "./components/deletaTarefa.js";

const criarTarefa = (evento) => {
    evento.preventDefault();
    const lista = document.querySelector("[data-list]");
    const input = document.querySelector("[data-form-input]");
    const valor = input.value;

    const tarefa = document.createElement("li");
    tarefa.classList.add("task");
    const conteudo = `<p classs = "content">${valor}</p>`;

    tarefa.innerHTML = conteudo;

    lista.appendChild(tarefa);
    tarefa.appendChild(BotaoConclui());
    tarefa.appendChild(DeletarTarefa());
    input.value = "";


};

const novaTarefa = document.querySelector("[data-form-button]");


novaTarefa.addEventListener('click', criarTarefa);






// evento
// onde vai acontecer - botão
// qual evento vai acontecer - click
// o que vai acontecer - fui clicado - ação => função

// function somar(num1, num2) {
//     console.log(num1+num2);
// }
// somar(10, 10);

// const multiplicar = (num1, num2) => num1*num2;
// multiplicar(10,10);









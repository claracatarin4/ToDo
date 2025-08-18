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
    input.value = "";

};

const novaTarefa = document.querySelector("[data-form-button]");


novaTarefa.addEventListener('click', criarTarefa);


const BotaoConclui = () => {
    const criarBotao = document.createElement("button");
    criarBotao.classList.add("check-button");
    criarBotao.innerText = 'Concluir';


    criarBotao.addEventListener('click', concluirTarefa);
    return criarBotao;



}

const concluirTarefa = (evento) => {

    const finalizar = evento.target //button
    const tarefaCompleta = finalizar.parentElement; //li
    tarefaCompleta.classList.toggle('done'); 
};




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









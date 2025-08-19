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

export default BotaoConclui;
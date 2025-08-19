const DeletarTarefa = () => {
    const criarBotao = document.createElement("button");
    criarBotao.classList.add("delete-button");
    criarBotao.innerText = 'Deletar';  
    
    criarBotao.addEventListener('click', tarefaDeletada);
    return criarBotao;
}

const tarefaDeletada = (evento) => {
    const deletar = evento.target //button
    const tarefaDeletada = deletar.parentElement; //li
    tarefaDeletada.remove(); 
}   


export default DeletarTarefa;


    




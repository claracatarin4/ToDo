const novaTarefa = document.querySelector("[data-form-button]");


novaTarefa.addEventListener('click', () => {
    
    const tarefa = document.querySelector("[data-form-input]")
    const valor = tarefa.value;
    console.log(valor);

});



// evento
// onde vai acontecer - botão
// qual evento vai acontecer - click
// o que vai acontecer - fui clicado - ação => função

// function somar(num1, num2) {
//     console.log(num1+num2);
// }

 //somar (10,10);



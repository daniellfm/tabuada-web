// Seleção elementos
const multiplicationForm = document.querySelector("#multiplication-form");
const numberInput = document.querySelector("#number");
const multiplicationInput = document.querySelector("#multiplicator");


const multiplicationTable = document.querySelector("#multiplication_operations");
const multiplicationTitle = document.querySelector("#multiplication-title span");

// Funções
const createTable = (number, multiplicatorNumber) => {
    multiplicationTable.innerHTML = ""; // Limpa a tabela anterior

    for (let i = 1; i <= multiplicatorNumber; i++) {
        const result = number * i;

        const template = `
            <div class="row"> 
                <div class="operation">${number} x ${i} = </div>
                <div class="result">${result}</div>
            </div>`;

        const parser = new DOMParser();
        const htmlTemplate = parser.parseFromString(template, "text/html");
        const row = htmlTemplate.querySelector(".row");

        multiplicationTable.appendChild(row);
    }
    
    // Atualiza o título com o número atual
    multiplicationTitle.innerText = number;
};

// Eventos
multiplicationForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const multiplicationNumber = +numberInput.value;
    const multiplicatorNumber = +multiplicationInput.value;

    if (!multiplicationNumber || !multiplicatorNumber) return;

    // CORREÇÃO: Chamando a função para criar a tabela!
    createTable(multiplicationNumber, multiplicatorNumber);
});
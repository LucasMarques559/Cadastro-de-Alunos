let cadastroAluno = {};

do {
    cadastroAluno.nome = prompt("Insira seu nome: ");
} while (!cadastroAluno.nome.trim().includes(" "));

cadastroAluno.cpf = prompt("Insira seu CPF: ");

while(isNaN(cadastroAluno.cpf)) {
    alert("Apenas números!");
    cadastroAluno.cpf = prompt("Insira seu CPF: ");
}

cadastroAluno.nascimento = prompt("Insira sua data de nascimento: ");

while(isNaN(cadastroAluno.nascimento)) {
    alert("Apenas números!");
    cadastroAluno.nascimento = prompt("Insira sua data de nascimento: ");
}

cadastroAluno.matricula = matricula();

function matricula() {
    return `${(Math.floor(Math.random() * 90000) + 10000)}2026`; 
}

for(let key in cadastroAluno) {
    alert(cadastroAluno[key]);
}

console.log(cadastroAluno);
const prompt = require("prompt-sync")({ sigin: true });


// ================== MENU PRINCIPAL ==================
let opcao;
do {
    console.log("=== MENU INTERATIVO ===");
    console.log("1 - Classificação de Nadador");
    console.log("2 - Cálculo de Médias");
    console.log("3 - Crédito Bancário");
    console.log("4 - Cálculo de Compra");
    console.log("5 - Aumento Salarial");
    console.log("6 - Sair");
    opcao = parseInt(prompt("Escolha uma opção: "));

    switch (opcao) {
        case 1:
            classificacaoNadador();
            break;
        case 2:
            calcularMedia();
            break;
        case 3:
            creditoBancario();
            break;
        case 4:
            calculoCompra();
            break;
        case 5:
            aumentoSalarial();
            break;
        case 6:
            console.log("Saindo do sistema...");
            break;
        default:
            console.log("Opção inválida!");
    }
} while (opcao !== 6);

// ================== FUNÇÃO 1 ==================
// Classificação de nadadores por idade
function classificacaoNadador() {
    let idade = parseInt(prompt("Digite a idade do nadador: "));
    // Estruturas condicionais IF/ELSE para verificar faixa etária
    if (idade >= 5 && idade <= 7) {
        console.log("Categoria: Infantil A");
    } else if (idade >= 8 && idade <= 10) {
        console.log("Categoria: Infantil B");
    } else if (idade >= 11 && idade <= 13) {
        console.log("Categoria: Juvenil A");
    } else if (idade >= 14 && idade <= 17) {
        console.log("Categoria: Juvenil B");
    } else if (idade >= 18) {
        console.log("Categoria: Adulto");
    } else {
        console.log("Idade fora das categorias.");
    }
}

// ================== FUNÇÃO 2 ==================
// Cálculo de médias (aritmética, ponderada e harmônica)
function calcularMedia() {
    let notas = [];
    // Estrutura de repetição para preencher um array com 3 notas
    for (let i = 0; i < 3; i++) {
        notas.push(parseFloat(prompt(`Digite a nota ${i + 1}: `)));
    }

    console.log("Escolha o tipo de média:");
    console.log("1 - Aritmética");
    console.log("2 - Ponderada (1,2,3)");
    console.log("3 - Harmônica");
    let opcao = parseInt(prompt("Opção: "));

    let media;
    if (opcao === 1) {
        media = (notas[0] + notas[1] + notas[2]) / 3;
    } else if (opcao === 2) {
        media = (notas[0] * 1 + notas[1] * 2 + notas[2] * 3) / 10;
    } else if (opcao === 3) {
        media = 3 / ((1 / notas[0]) + (1 / notas[1]) + (1 / notas[2]));
    } else {
        console.log("Opção inválida!");
        return;
    }
    console.log(`Média calculada: ${media.toFixed(2)}`);
}

// ================== FUNÇÃO 3 ==================
// Crédito especial baseado no saldo médio
function creditoBancario() {
    let saldo = parseFloat(prompt("Digite o saldo médio do cliente: "));
    let credito = 0;

    if (saldo <= 200) {
        credito = 0;
    } else if (saldo <= 400) {
        credito = saldo * 0.2;
    } else if (saldo <= 600) {
        credito = saldo * 0.3;
    } else {
        credito = saldo * 0.4;
    }

    console.log(`Saldo médio: R$ ${saldo.toFixed(2)}`);
    console.log(`Crédito disponível: R$ ${credito.toFixed(2)}`);
}

// ================== FUNÇÃO 4 ==================
// Cálculo do valor de compra com base no código do produto
function calculoCompra() {
    // Usando um objeto como tabela de preços (poderia ser matriz também)
    let tabelaPrecos = {
        2: 32.0,
        3: 45.0,
        4: 37.0,
        5: 32.0,
        6: 45.0
    };

    let codigo = parseInt(prompt("Digite o código do produto (2, 3, 4, 5 ou 6): "));
    let qtd = parseInt(prompt("Digite a quantidade: "));

    if (tabelaPrecos[codigo] !== undefined) {
        let total = tabelaPrecos[codigo] * qtd;
        console.log(`Preço unitário: R$ ${tabelaPrecos[codigo].toFixed(2)}`);
        console.log(`Preço total: R$ ${total.toFixed(2)}`);
    } else {
        console.log("Código de produto inválido!");
    }
}

// ================== FUNÇÃO 5 ==================
// Cálculo do aumento de salário por cargo
function aumentoSalarial() {
    let salario = parseFloat(prompt("Digite o salário atual: "));
    let cargo = parseInt(prompt("Digite o código do cargo (101-Gerente, 102-Engenheiro, 103-Técnico): "));

    let percentual;
    if (cargo === 101) {
        percentual = 0.1;
    } else if (cargo === 102) {
        percentual = 0.2;
    } else if (cargo === 103) {
        percentual = 0.3;
    } else {
        percentual = 0.4; // Padrão caso cargo não esteja na tabela
    }

    let novoSalario = salario + (salario * percentual);
    console.log(`Salário antigo: R$ ${salario.toFixed(2)}`);
    console.log(`Novo salário: R$ ${novoSalario.toFixed(2)}`);
    console.log(`Diferença: R$ ${(novoSalario - salario).toFixed(2)}`);
}

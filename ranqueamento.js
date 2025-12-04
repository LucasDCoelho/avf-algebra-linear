const BANCO_DE_QUESTOES = {
    "Questão 6": [
        [0, 1, 1, 0],
        [0, 0, 1, 0], 
        [1, 0, 0, 1],
        [1, 0, 0, 0]  
    ],
    
    "Questão 7": [
        [0, 1, 1, 1, 0], 
        [1, 0, 0, 0, 1],
        [0, 0, 0, 0, 1],
        [0, 1, 0, 0, 0],
        [0, 1, 1, 0, 0]
    ],

    "Questão 8": [
        [0, 1, 1, 0, 1, 1, 0, 0, 0, 1],
        [0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        [0, 1, 1, 0, 0, 1, 1, 0, 0, 1],
        [0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
        [0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
        [0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
        [0, 1, 1, 0, 0, 1, 0, 1, 0, 1],
        [0, 0, 0, 0, 0, 1, 0, 0, 0, 0]
    ]
};

const TOLERANCIA = 1e-5;

function transposta(matriz) {
    return matriz[0].map((_, colIndex) => matriz.map(row => row[colIndex]));
}

function multiplicarMatrizVetor(matriz, vetor) {
    return matriz.map(row => 
        row.reduce((soma, valor, i) => soma + (valor * vetor[i]), 0)
    );
}

function calcularNorma(vetor) {
    return Math.sqrt(vetor.reduce((soma, val) => soma + (val * val), 0));
}

function normalizar(vetor) {
    const norma = calcularNorma(vetor);
    if (norma === 0) return vetor;
    return vetor.map(val => val / norma);
}

function calcularErro(v1, v2) {
    let somaDiff = 0;
    for (let i = 0; i < v1.length; i++) {
        somaDiff += Math.pow(v1[i] - v2[i], 2);
    }
    return Math.sqrt(somaDiff);
}


function resolverRanking(nomeQuestao, matrizAdjacencia) {
    const n = matrizAdjacencia.length;
    const AT = transposta(matrizAdjacencia);
    
    let vetorAutoridade = new Array(n).fill(1);
    vetorAutoridade = normalizar(vetorAutoridade);
    
    let erro = 1.0;
    let iteracoes = 0;

    while (erro > TOLERANCIA) {
        iteracoes++;
        let autoridadeAnterior = [...vetorAutoridade];

        let vetorHubs = multiplicarMatrizVetor(matrizAdjacencia, vetorAutoridade);
        
        let novaAutoridade = multiplicarMatrizVetor(AT, vetorHubs);
        
        vetorAutoridade = normalizar(novaAutoridade);

        erro = calcularErro(vetorAutoridade, autoridadeAnterior);

        if (iteracoes > 1000) break; 
    }

    return {
        nome: nomeQuestao,
        iteracoes: iteracoes,
        ranking: vetorAutoridade
            .map((score, i) => ({ id: i + 1, score: score }))
            .sort((a, b) => b.score - a.score)
    };
}


console.log("=== SISTEMA DE CLASSIFICAÇÃO DE PÁGINAS WEB ===");
console.log(`Tolerância de Erro Definida: ${TOLERANCIA}\n`);

for (const [nome, matriz] of Object.entries(BANCO_DE_QUESTOES)) {
    const resultado = resolverRanking(nome, matriz);
    
    console.log(`>>> SOLUÇÃO: ${resultado.nome.toUpperCase()}`);
    console.log(`Convergiu em ${resultado.iteracoes} iterações.`);
    console.log(`----------------------------------------`);
    console.log(`Posição | Site   | Peso (Autoridade)`);
    console.log(`----------------------------------------`);
    
    resultado.ranking.forEach((item, index) => {
        const posicao = (index + 1) + "º";
        const site = "Site " + item.id;
        const score = item.score.toFixed(6);
        
        console.log(`${posicao.padEnd(7)} | ${site.padEnd(6)} | ${score}`);
    });
    console.log(`\n` + "=".repeat(40) + `\n`);
}
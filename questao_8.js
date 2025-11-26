
const matrizQuestao8 = [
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
];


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

function calcularErro(vAtual, vAnterior) {
    let somaDiferencasQuadradas = 0;
    for (let i = 0; i < vAtual.length; i++) {
        somaDiferencasQuadradas += Math.pow(vAtual[i] - vAnterior[i], 2);
    }
    return Math.sqrt(somaDiferencasQuadradas);
}

function calcularRanking(matrizAdjacencia) {
    const n = matrizAdjacencia.length;
    const AT = transposta(matrizAdjacencia);

    let vetorAutoridade = new Array(n).fill(1);
    vetorAutoridade = normalizar(vetorAutoridade);

    let erro = 1.0;
    let iteracoes = 0;

    console.log(`Iniciando cálculo com tolerância de ${TOLERANCIA}...`);

    while (erro > TOLERANCIA) {
        iteracoes++;

        let autoridadeAnterior = [...vetorAutoridade];

        let vetorHubs = multiplicarMatrizVetor(matrizAdjacencia, vetorAutoridade);

        let novaAutoridade = multiplicarMatrizVetor(AT, vetorHubs);

        vetorAutoridade = normalizar(novaAutoridade);

        erro = calcularErro(vetorAutoridade, autoridadeAnterior);
    }

    console.log(`Convergência atingida em ${iteracoes} iterações.\n`);

    let resultados = vetorAutoridade.map((score, index) => {
        return {
            id: index + 1,
            score: score,
            scoreFormatado: score.toFixed(8)
        };
    });

    resultados.sort((a, b) => b.score - a.score);

    return resultados;
}

const rankingFinal = calcularRanking(matrizQuestao8);

console.log("=== RANKING FINAL DOS SITES (QUESTÃO 8) ===");
console.log("Posição | Site   | Peso de Autoridade");
console.log("-".repeat(40));

rankingFinal.forEach((item, index) => {
    console.log(`${index + 1}º      | Site ${item.id.toString().padEnd(2)} | ${item.scoreFormatado}`);
});

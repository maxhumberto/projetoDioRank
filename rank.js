function calcularRank(vitorias, derrotas) {
  // Calcula o saldo
  let saldo = vitorias - derrotas;

  // Determina o nível com base na quantidade de vitórias
  let nivel = "";
  if (vitorias < 10) {
    nivel = "Ferro";
  } else if (vitorias <= 20) {
    nivel = "Bronze";
  } else if (vitorias <= 50) {
    nivel = "Prata";
  } else if (vitorias <= 80) {
    nivel = "Ouro";
  } else if (vitorias <= 90) {
    nivel = "Diamante";
  } else if (vitorias <= 100) {
    nivel = "Lendário";
  } else {
    nivel = "Imortal";
  }

  // Retorna um objeto com saldo e nível
  return { saldo, nivel };
}

// Exemplo de uso da função
let vitorias = 90;
let derrotas = 20;

let resultado = calcularRank(vitorias, derrotas);

console.log(`O Herói tem de saldo de ${resultado.saldo} está no nível de ${resultado.nivel}`);
let prova1 = false;
let prova2 = false;
let prova3 = false;
let prova4 = false;
let prova5 = false;
let prova6 = false;
let provante1 = prompt("inserisci si o no");
let provante2 = prompt("inserisci si o no");
let provante3 = prompt("inserisci si o no");
let provante4 = prompt("inserisci si o no");
let provante5 = prompt("inserisci si o no");
let provante6 = prompt("inserisci si o no");

if (provante1 === "si") {
    prova1 = true;
}
if (provante2 === "si") {
    prova2 = true;
}
if (provante3 === "si") {
    prova3 = true;
}
if (provante4 === "si") {
    prova4 = true;
}
if (provante5 === "si") {
    prova5 = true;
}
if (provante6 === "si") {
    prova6 = true;
}

const tests = [prova1, prova2, prova3, prova4, prova5, prova6];
const hasTrue = tests.every(isTrue => isTrue === true);

console.log(hasTrue);
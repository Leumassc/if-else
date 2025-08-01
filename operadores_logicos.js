
//Verdadeirro && Verdadeiro = Verdadeiro
/*if(2 == 2 && 3 >= 8){
    document.write("Verdadeiro");
}
else {
    document.write("Falso");
}*/


//Verdadeirro || falso = Verdadeiro
/*if(2 == 2 || 3 >= 8){
    document.write("Verdadeiro");
}
else {
    document.write("Falso");
}*/

/*var media = 7;
var faltas_máximas = 15;
var nome = prompt("Digite o nome do aluno: ");
var nota1 = prompt("Digite a nota do aluno: ");
var faltas_máximas = prompt("Digite a quantidade de faltas do aluno: ");


if (nota1 >= media && faltas_máximas <= 15) {

    document.write("O aluno " + nome + " está Aprovado" + "<br>");
}
    else {
            document.write("O aluno " + nome + " está em Recuperação" + "<br>");
    }
*/

var idade = prompt("Digite a sua idade: ");

if (idade >= 0 && idade <= 15) {
    document.write("Você é uma criança.");
}

else if (idade > 15 && idade <= 30) {
    document.write("Você é um jovem.");
}

else if (idade > 30 && idade <= 60) {
    document.write("Você é um adulto.");
}

else if (idade > 60) {
    document.write("Você é um idoso.");
}
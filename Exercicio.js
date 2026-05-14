let niveis = [1000, 1002, 2002, 5002, 7002, 8002, 9002, 10002]
let nome = "ViNNyACR";

for (let index = 0; index < niveis.length; index++) {
    console.log(`index: ${index}`);
    const xp = niveis[index];
    console.log(`xp: ${xp}`);
    if (xp === 1000) {
    nivel = "Ferro";
}
if (xp > 1001 && xp < 2000) {
    nivel = "Bronze";
}
if (xp > 2001 && xp < 5000) {
    nivel = "Prata";
}
if (xp > 5001 && xp < 7000) {
    nivel = "Ouro";
}
if (xp > 7001 && xp < 8000) {
    nivel = "Platina";
}
if (xp > 8001 && xp < 9000) {
    nivel = "Ascendente";
}
if (xp > 9001 && xp < 10000) {
    nivel = "Imortal";
}
if (xp >= 10001) {
    nivel = "Radiante";
}
console.log(`O Herói de nome ${nome} está no nível de ${nivel}`);
console.log("Aumentando Xp");   
}
let nome =  "Carlos"
let xp = 7000

if(xp <= 1000)
{
    console.log("Quantidade de (XP): Ferro.")
}else if(xp >= 1001 && xp <= 2000)
{
    console.log("Quantidade de (XP): Bronze.")
}else if(xp >= 2001 && xp <= 5000)
{
    console.log("Quantidade de (XP): Prata.")
}else if(xp >= 6001 && xp <= 7000 )
{
    console.log("Quantidade de (XP): Ouro.")
}else if(xp >= 5001 && xp <= 8000)
{
    console.log("Quantidade de (XP): Platina Diamante.")
}else if(xp >= 8001 && xp <= 9000)
{
    console.log("Quantidae de (XP): Ascendente.")
}else if(xp >= 9001 && xp <= 10000)
{
    console.log("Quantidade de (XP): Imortal.")
}else
{
    console.log("Quantidade de (XP): Radiante.")
}

console.log(`O Herói ${nome} está no nível de ${xp}`)
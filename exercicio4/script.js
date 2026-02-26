let a= 4;
let b= 2;

function dividirNumero(a,b){
    try{
        if(b ===0){
            throw new Error("Erro: Divisão por zero não é permitido")
        }
        total = a/b;
        return total;
    }
}
const mongoose = require("mongoose");
const prompt = require("prompt-sync")({sigint: true});

//Conectar ao servidor
mongoose.connect("mongodb://127.0.0.1:27017/saude", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("Conectado ao MongoDB"))
.catch(err => console.error("Erro ao conectar", err));

const WorkOut = mongoose.model("clientes", {
    nome: String,
    idade: Number,
    peso: Number,
    altura: Number,
    imc: Number,
    recomendacao: String
});

async function adicionarClientes(){
    try{
        const nome = prompt("Digite o nome do Cliente");
        const idade = parseInt(prompt("Digite a idade: "));
        const peso = parseFloat(prompt("Digite o peso: "));
        const altura = parseFloat(prompt("Digite a altura: "));
        let recomendacao = '';
        let imc = peso / (altura * altura);

        if(imc <= 18.5){
            recomendacao = "Bulking"
        }else if(imc <= 24.9){
            recomendacao = "Manter peso"
        }else{
            recomendacao = "Perda de peso"
        }
        console.log(nome, idade, peso, altura, imc, recomendacao);
        const cliente = new WorkOut({nome, idade, peso, altura, imc, recomendacao});
        await cliente.save();
        console.log("Clientes adicionados");
    }catch (err){
        console.error("Erro ao adicionar clientes", err)
    }
}


async function Deletar(){
    try{
        const nome = prompt("Digite o nome: ");
        const clienteDeletado = WorkOut.findByIdAndDelete(nome);
        if(!clienteDeletado){
            console.log("Cliente nao encontrado");
        }else{
            console.log("Cliente removido!");
        }
    }catch (err){
        console.error("Erro ao excluir cadastro", err);
    }
}
function main() {
    while(true){
        console.log("\n ---Clientes---");
        console.log("1 - Adicionar Clientes");
        console.log("2 - Remover Clientes");
        console.log("0 - Sair");

        let opcao = prompt("digite sua opção: ");
        switch(opcao){
            case "1":
                adicionarClientes();
                break;
            case "2":
                Deletar();
                break;
            case "0":
                console.log("Saindo...");
                mongoose.disconnect()
                process.exit();
            default:
                console.log("Opção invalida");
        }   
    }
}
main();
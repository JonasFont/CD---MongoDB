const mongoose = require("mongoose");

//Conectar ao servidor
mongoose.connect("mongodb://127.0.0.1:27017/testeServidor", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("Conectado ao MongoDB"))
.catch(err => console.error("Erro ao conectar", err));

const Teste = mongoose.model("Teste", {
    nome: String,
    idade: Number,
});

async function CriarDocumento() {
    try{
        const doc = new Teste({nome: "Teste", idade: 99});
        await doc.save();
        console.log("Documento salvo:", doc);
    }catch (err){
        console.error("Erro ao salvar documento", err);
    }finally {
        mongoose.disconnect(); 
    }
}

CriarDocumento();
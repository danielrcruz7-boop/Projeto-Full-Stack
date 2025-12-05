function log(etapa){
    return console.log(etapa + new Date().toLocaleTimeString());
}

function requisicaoSimulada(nome, tempoMs = 1500, devefalhar = false){
    return new Promise((resolve, reject)=>{
       setTimeout(()=>{
            if(devefalhar){
                reject(new Error(`Falha em ${nome} `))//Erro
            }else{
                resolve(`${nome} concluida em ${tempoMs}ms`)//sucesso
             }
        }, tempoMs)
    })
}

function exemploThenCatch(){
    log("1. Início (sem await)");
    requisicaoSimulada("Buscar Usuario", 2000)// demora 2s
    .then((resultado)=>{ log (`3. Then ${resultado}`)})
    .catch((erro) => {
        console.log("erro capturado com .catch" + errors.message)
    })
    log("2. Continuou o fluxo sem esperar a promise");
}

async function exemploTryCatch(){
    log("1. Etapa com Adsync Await");
    try {
        const resultado = requisicaoSimulada("Buscar usuario", 2000)
        log("2. Resultado obtido com await"+ resultado)
    } catch (error) {
        console.error(error.mesage)    
    }
    log("3 Só roda depois do Await")
}

exemploTryCatch()


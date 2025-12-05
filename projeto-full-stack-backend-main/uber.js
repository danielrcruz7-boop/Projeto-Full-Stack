const pedir = new promisse ((resolve, reject)=>{
    console.log("chamando uber...")
    const motoristaAceito= true 
    setTimeout(()=>{
        if (motoristaAceito){
           resolve("Motorista a caminho")
        } else{
            reject("motorista não aceitou a corrida")
        }
        }, 5000);
    })
pedir .then((msg)=>{
    console.log(msg)
})
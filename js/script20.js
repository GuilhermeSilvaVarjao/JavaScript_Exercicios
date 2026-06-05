alert("Temporizador de 1 minuto")

let contadora = 0


let tempo = setInterval(() => {
    contadora++
    
    console.log("00" + ":"  + contadora)

    if (contadora ===60){
        clearInterval(tempo)
        console.log("Temporizador parado")
    }
}, 200)
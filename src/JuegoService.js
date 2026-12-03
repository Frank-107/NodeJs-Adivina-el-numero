import {Router} from "express"

const juegoRouter = Router()


const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];


var registros = 2;

juegoRouter.get("/", (req, res) => {
    res.send(partidas)
})


juegoRouter.post("/", (req, res) => {
    const {jugador} = req.body
    if (!jugador) {
        return res.status(400).send("no se especifico el nombre del jugador")
    }
    partidas.push(
        {
            id: partidas.length + 1,
            jugador: jugador,
            numeroSecreto: Math.floor(Math.random()*10)+1,
            intentos: 0,
            estado: "EN_CURSO",
            ganado: false
        }
    )
    res.status(201).send("jugador registrado con exito")
})


juegoRouter.post("/partida/:id", (req, res) => {
    const {numero} = req.body
    const {id} = req.params

    if (!numero || !id){
        return res.status(400).send("no se econtro el numero y/o id")
    }




    const partidaActual = partidas.find(partida => partida.id == id)

    if (!partidaActual) {
        res.status(404).send("noo se encontro la partida")
        return
    }

    if (partidaActual.estado=="FINALIZADA"){
        return res.status(400).send("no se pueden jugar en partidas finalizadas ")
    }

    partidaActual.intentos++
    if (partidaActual.numeroSecreto===numero){
        partidaActual.estado = "FINALIZADA"
        partidaActual.ganado = true
        return res.status(200).send("Ganaste")
    }else if(partidaActual.numeroSecreto>numero){

        return res.send("El numero es mayor")
    }else if(partidaActual.numeroSecreto<numero){

        return res.send("El numero es menor")
    }


})




export default juegoRouter
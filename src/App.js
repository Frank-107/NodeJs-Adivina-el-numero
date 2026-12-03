import cors from "cors"
import express from "express"
import juegoRouter from "./JuegoService.js"


const app = express()
app.use(cors())
app.use(express.json())

app.get("/" , (req, res)=>{
    res.send("¡Bienvenido a Adivina el Número!")
})

app.use("/juego",juegoRouter)


export default app

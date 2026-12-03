import app from "./App.js";
import "dotenv/config";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>{
    console.log("index corriendo en el puerto " + PORT)
})

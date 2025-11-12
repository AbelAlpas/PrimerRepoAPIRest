import cors from 'cors'
import dotenv from 'dotenv';
import express, { Request, Response } from 'express'
//Cargamos las variables de entorno de nuestro archivo .env para asi usarlas
//Apuntamos a nuestro archivo que se encuentra en el siguiente path
dotenv.config({path: './src/config/.env'});
//Cargamos express
const app = express();
//Dejamos que cualquier dominio consuma nuestra API
app.use(cors());
//Establecemos PORT como el puerto que se encuentra en nuestro archivo .env
const PORT = process.env.PORT || 3000;
app.get('/', (req: Request, res: Response)=>{
    res.json("Te hablo desde miami");
})
app.listen(PORT, ()=>{
    console.log(`Escuchando en el puerto ${PORT}`);
})
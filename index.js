import dotenv from "dotenv"; // 1. Primero importamos dotenv
import app from "./app.js";
import connectDB from "./src/config/database.js";

// 2. ¡MUY IMPORTANTE! Activamos dotenv antes de cualquier otra cosa
dotenv.config();

const PORT = process.env.PORT || 4000;

// 3. Ahora que el .env ya se leyó, sí podemos conectar la base de datos
connectDB();

// Escuchar peticiones
app.listen(PORT, () => {
    console.log(` Server running smoothly on port ${PORT}`);
});
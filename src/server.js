import app from "./app.js";
import http from "http";
import { Server } from "socket.io";
import env from "./config/env.config.js";
import { connectDB } from "./dao/services.dao.js";

const httpServer = http.createServer(app);
const io = new Server(httpServer);

app.set("io", io);

const startServer = async () => {
    await connectDB();

    httpServer.listen(env.PORT, () => {
        console.log("Servidor iniciado correctamente.");
        console.log(`Puerto: ${env.PORT}`);
        console.log(`Entorno: ${env.NODE_ENV}`);
    });
};

startServer();

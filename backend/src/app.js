import express from "express";
import {createServer} from "node:http";
import dotenv from "dotenv/config.js";
import {Server} from "socket.io";
import mongoose from "mongoose";
import {connectToSocket} from "./controllers/socketManager.js";
import cors from "cors";
import userRoutes from "./routes/users.routes.js";


const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.set("port", process.env.PORT || 8000);
app.use(cors());
app.use(express.json({limit: "40kb"}));
app.use(express.urlencoded({limit:"40kb", extended:true}));

app.use("/api/v1/users", userRoutes);

app.get('/', (req, res)=>{
    return res.json("Hello World!");
});

const start = async()=>{
    const connection_db = await mongoose.connect(process.env.MONGO_URI);
    console.log(`Successfully Connected to the MONGODB. Host is ${connection_db.connection.host}`);
    server.listen(app.get("port"), ()=>{
        console.log("Listening on port 8000")
    });
}

start();

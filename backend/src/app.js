import express from "express";
import {createServer} from "node:http";

import {Server} from "socket.io";

import mongoose from "mongoose";   
import { connectToSocket } from "./controllers/socketManager.js"; 

import cors from "cors";
import userRoutes from "./controllers/routes/userRoutes.js";    

const app = express();
const server = createServer(app);
const io =connectToSocket(server);


app.set("port",(process.env.PORT || 8000));
app.use(cors());
app.use(express.json({limit:"40kb"}));
app.use(express.urlencoded({extended:true,limit:"40kb"}));

app.use("/api/v1/users", userRoutes);
//app.use("/api/v2/users", newuserRoutes);

const start=async () => {
    const connectionDb=await mongoose.connect("mongodb+srv://apnacollegesigma4_db_user:f8uPqryrUh8RvtQB@cluster0.ql9bnth.mongodb.net/?");  
    
    console.log("MONGO CONNECTED DB HOST: " + connectionDb.connection.host);
    server.listen(app.get("port"), () => {   
        console.log("LISTENING ON PORT " + app.get("port"))
    });

}  

start();

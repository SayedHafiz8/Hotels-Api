import app from "./app.js";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({path: "config.env"})

import Hotel from "./models/hotelModel.js";
import { dbConnection } from "./config/database.js";



dbConnection();






const PORT = process.env.PORT;
const server = app.listen(PORT, "localhost", () => {
    console.log("Server is Running");
});

process.on("unhandledRejection", (err) => {
    console.log(`unhandledRejection Errors: ${err.name} | ${err.message}`);
    server.close(() => {
        console.log("Shutting Down....");
        process.exit(1);
    })
})
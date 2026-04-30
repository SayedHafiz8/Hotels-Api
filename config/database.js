import mongoose from "mongoose";


export const dbConnection = ()=>{
    mongoose.connect(process.env.DB_CONNECTION).then(()=>{
    console.log("Connecting To DB Successfuly");
}).catch((err) => {
    console.error("Could not connect to MongoDb", err);
});
}
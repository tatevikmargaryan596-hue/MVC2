const express = require ("express");
const router = require ("router");
const app = express();
app.use (express.json());
app.use("/V1",router);
require ("dotenv").config();
const port = process.env.PORT;
app.listen(port, ()=>{
    console.log("Connected");   
});
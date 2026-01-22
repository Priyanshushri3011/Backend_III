const express = require('express');
const dotenv = require('dotenv');
const Connection = require('./Config/Database');

dotenv.config();

const app=express();
const port=process.env.PORT || 5000

app.use(express.json());

Connection();

app.get("/",(req,res)={
    res.send("running")
    
})

app.listen(port,()=>{
    console.log(`server is running on ${port}`);
    
})
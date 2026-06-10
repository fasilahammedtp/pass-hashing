import express from "express";
import bcrypt from "bcrypt"


const app=express();
app.use(express.json())

let savedHash="";

app.post("/signup",async(req,res)=>{
        const{password}=req.body;

        const hashed=await bcrypt.hash(password,10);

        savedHash=hashed;

        res.json({
            nessage:"password hashed",
            hash:hashed
        })  
})

app.post("/login",async(req,res)=>{
    const {password}=req.body;

    const match=await bcrypt.compare(password,savedHash)

    if(match){
        res.send("login success")
    }else{
        res.send("wrong pass")
    }
})


app.listen(3000)  




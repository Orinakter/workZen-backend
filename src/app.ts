import express, { Application, Request, Response } from "express";

const app:Application = express();

// middleware

app.use(express.json());

// routing middleware

// route route

app.get("/",(req:Request,res:Response)=>{

    res.status(200).json({
        success:true,
        message:"This is Root Route",
        data:{}
    })
})

export default app;
import express, { Application, Request, Response } from "express";
import { notFound } from "./utilis/notFound";
import { globalErrorHandler } from "./utilis/globalErrorHandler";
import { authRouter } from "./moduler/auth/auth.route";

const app:Application = express();

// middleware

app.use(express.json());

// routing middleware
app.use("/api/auth",authRouter);
// route route

app.get("/",(req:Request,res:Response)=>{

    res.status(200).json({
        success:true,
        message:"This is Root Route",
        data:{}
    })
})

// not found error middleware

app.use(notFound);

// global error handler
app.use(globalErrorHandler);

export default app;
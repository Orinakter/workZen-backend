import express, { Application, Request, Response } from "express";
import { notFound } from "./utilis/notFound";
import { globalErrorHandler } from "./utilis/globalErrorHandler";
import { authRouter } from "./moduler/auth/auth.route";
import cookieParser from "cookie-parser";
import { userRouter } from "./moduler/user/user.route";
import { companyRouter } from "./moduler/company/company.route";

const app:Application = express();

// middleware

app.use(express.json());
app.use(cookieParser());

// routing middleware
app.use("/api/auth",authRouter);
app.use("/api/users",userRouter);
app.use("/api/company",companyRouter);



// Root route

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
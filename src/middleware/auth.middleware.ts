import jwt, { JwtPayload } from "jsonwebtoken";
import { Role } from "../../prisma/generated/prisma/enums";
import { catchAsync } from "../utilis/catchAsync";
import { NextFunction, Request, Response } from "express";
import { jwtUtils } from "../utilis/jwt";
import config from "../config/config";
import { prisma } from "../lib/prisma";


export const auth = (...required:Role[])=>{
    return catchAsync(
        async(req:Request,res:Response,next:NextFunction)=>{
            const token = req.cookies.accessToken;
            if(!token){
                throw new Error ("you are not logged in, please log in and generate token");
            }
            const decodedToken = jwtUtils.verifyToken(token,config.jwt_access_secret) as JwtPayload;
            if(!decodedToken.success){
                throw new Error (decodedToken.error)

            }
            const{id,name,email,role} = decodedToken.data;
            const user = await prisma.user.findUnique({
            where:{
                id,
                name,
                email,
                role
            }
          })
          if(!user){
            throw new Error("User not found, please login")
          }

          const decodedUser = decodedToken.data;
          req.user = decodedUser

            next();
        }
        
    )
}
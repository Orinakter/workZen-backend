import HttpStatus from "http-status";
// get my profile 

import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utilis/catchAsync";
import { userService } from "./user.service";
import { sendResponse } from "../../utilis/sendResponse";

const getMyProfile = catchAsync(
    async(req:Request,res:Response,next:NextFunction)=>{
        const userId = req?.user;
        const result = await userService.getMyProfileFromDB(userId?.id as string);

        sendResponse(res,{
            success:true,
            statusCode:HttpStatus.OK,
            message:"My profile retrieved successfully",
            data:result

        })

    }
)

export const userController = {
    getMyProfile
}
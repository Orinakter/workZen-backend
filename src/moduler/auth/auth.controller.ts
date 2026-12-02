import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utilis/catchAsync";
import { authService } from "./auth.service";
import { sendResponse } from "../../utilis/sendResponse";
import HttpStatus from "http-status";

// user registration

const createUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const body = req.body;
    const result = await authService.registerUserDB(body);

    sendResponse(res, {
    success: true,
    statusCode: HttpStatus.CREATED,
    message: "Registration user successfully",
    data: result,
  });
  },
);

// login User

const loginUser = catchAsync(
  async(req:Request,res:Response,next:NextFunction)=>{
    const body = req.body;
    const{ accessToken, refreshToken } = await authService.loginUserFromDB(body);

    res.cookie("accessToken",accessToken,{
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 3,
    })

    res.cookie("refreshToken",refreshToken,{
       httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
    })

    sendResponse(res,{
      success:true,
      statusCode:HttpStatus.CREATED,
      message: "User login successfully",
      data:{ accessToken, refreshToken },
    })
    
    
  }
)

export const authController = {
  createUser,
  loginUser
};

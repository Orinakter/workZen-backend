import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utilis/catchAsync";
import { companyService } from "./company.service";
import { sendResponse } from "../../utilis/sendResponse";
import HttpStatus from "http-status";
import { prisma } from "../../lib/prisma";

// Create Company
const createCompany = catchAsync(
  async (req: Request, res: Response) => {
    // Get authenticated user
    const user = req.user;

    // Check user authentication
    if (!user) {
      throw new Error("You are not authorized");
    }

    // Get user id and role
    const userId = user.id;
   

    // Call service
    const result = await companyService.createCompanyIntoDB(
      req.body,
      userId,
     
    );

    // Send response
    sendResponse(res, {
      success: true,
      statusCode: HttpStatus.CREATED,
      message: "Company created successfully",
      data: result,
    });
  }
);

// get my company

const getMyCompany = catchAsync(
  async(req:Request,res:Response,next:NextFunction)=>{
    const user = req.user;
    const result = await companyService.getMyCompanyFromDB(user?.id as string);

    sendResponse(res,{
      success:true,
      statusCode:HttpStatus.OK,
      message:"My Company retrieved successfully",
      data:result
    })

  }
)

// update my company

const getUpdateMyCompany = catchAsync(
   async(req:Request,res:Response,next:NextFunction)=>{
    const body = req.body;
    const user = req?.user;
    const result = await companyService.getUpdateMyCompanyFromDB(body,user?.id as string);

    sendResponse(res,{
       success:true,
      statusCode:HttpStatus.OK,
      message:"Company Update successfully",
      data:result
    })

   }
)

// all company

const getAllCompany = catchAsync(
  async(req:Request,res:Response,next:NextFunction)=>{
    const result = await companyService.getAllCompanyFromDB();
     sendResponse(res,{
      success: true,
      statusCode:HttpStatus.OK,
      message:"Companies retrieved successfully",
      data:result
    })
  }
)

// get single company by id

const getSingleCompanyById = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;

    if (!id || typeof id !== "string") {
      throw new Error("Valid Company ID is required");
    }

    const result = await companyService.getSingleCompanyByIdFromDB(id);

    sendResponse(res, {
      success: true,
      statusCode: HttpStatus.OK,
      message: "Single company retrieved successfully",
      data: result,
    });
  }
);

// delete company

const deleteCompany = catchAsync(
  async (req: Request, res: Response) => {
    const user = req.user;

    if (!user) {
      throw new Error("User not found");
    }

    const result = await companyService.deleteCompany(user.id);

    sendResponse(res, {
      success: true,
      statusCode: HttpStatus.OK,
      message: "Company deleted successfully",
      data: result,
    });
  }
);


export const companyController = {
  createCompany,
  getMyCompany,
  getUpdateMyCompany,
  getAllCompany,
  getSingleCompanyById,
  deleteCompany
};
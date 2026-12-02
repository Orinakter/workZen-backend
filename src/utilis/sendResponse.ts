
import type { Response } from "express";
import { ISendResponse } from "./utilis.type";


export const sendResponse = <T>(
  res: Response,
  data: ISendResponse<T>
) => {
  res.status(data.statusCode).json({
    success: data.success,
    message: data.message,
    statusCode: data.statusCode,
    data: data.data,
    meta: data.meta,
  });
};

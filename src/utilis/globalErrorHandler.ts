import { ErrorRequestHandler } from "express";

export const globalErrorHandler: ErrorRequestHandler = (
  err,
  req,
  res,
  next
) => {
  console.log("ERROR:", err);

  res.status(500).json({
    success: false,
    message: err.message || "Something went wrong",
    data: {},
  });
};
import { Request, Response, NextFunction } from "express";
import { ZodError, treeifyError } from "zod";
import { HttpError } from "http-errors";

export default function errorMiddleware(err: any, req: Request, res: Response, next: NextFunction){
  let statusCode = err.statusCode ?? 500;
  let error = "";

  if(err instanceof ZodError){
    statusCode = 400;
    error = treeifyError(err).errors[0];
  }

  if(err instanceof HttpError){
    statusCode = err.statusCode;
    error = err.message;
  }

  console.log(err);

  return res.status(statusCode).json({ error: error || "Something went wrong." });
}
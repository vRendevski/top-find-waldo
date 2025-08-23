import * as z from "zod";
import { ZodObject, ZodType, ZodAny } from "zod";
import { Request, Response, NextFunction } from "express";

type SchemaShape = {
  body: ZodObject,
  query: ZodObject,
  params: ZodObject 
}

function validateWith<
  RequestSchemaType extends ZodObject<Partial<SchemaShape>> | ZodAny,
  ResponseSchemaType extends ZodType,
  ParamsType extends (z.infer<RequestSchemaType> extends { params: unknown } ? z.infer<RequestSchemaType>["params"] : unknown), 
  BodyType extends (z.infer<RequestSchemaType> extends { body: unknown } ? z.infer<RequestSchemaType>["body"] : unknown), 
  QueryType extends (z.infer<RequestSchemaType> extends { query: unknown } ? z.infer<RequestSchemaType>["query"] : unknown),
  ResponseType extends z.infer<ResponseSchemaType> 
>
  (requestSchema: RequestSchemaType,
   responseSchema: ResponseSchemaType,
   controller: (req: Request<ParamsType, any, BodyType, QueryType>, res: Response<ResponseType>, next: NextFunction) => any 
  ) 
  {
  return async (req: Request, res: Response, next: NextFunction) => {
    try{
      const data = requestSchema.parse({
        body: req.body,
        params: req.params,
        query: req.query
      }) as Partial<{ params: ParamsType, body: BodyType, query: QueryType }>;
      if(data.body) Object.assign(req.body, data.body);
      if(data.query) Object.assign(req.query, data.query);
      if(data.params) Object.assign(req.params, data.params);
      const dirtyResponse = await Promise.resolve(controller(req as Request<ParamsType, any, BodyType, QueryType>, res, next));
      const response = responseSchema.parse(dirtyResponse);
      res.json(response);
      next();
    }
    catch(err){
      next(err);
    }
  }
}

export default validateWith;
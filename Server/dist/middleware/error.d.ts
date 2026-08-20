import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";
export declare const errorHandler: (err: Error, _req: Request, res: Response, _next: NextFunction) => Response<any, Record<string, any>>;
export declare const notFoundHandler: (_req: Request, res: Response) => void;
export declare const validate: (schema: ZodSchema) => (req: Request, _res: Response, next: NextFunction) => void;
//# sourceMappingURL=error.d.ts.map
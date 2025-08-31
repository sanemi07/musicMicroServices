import type { NextFunction, Request, Response, RequestHandler } from "express"

export const TryCatch = (handler: RequestHandler): RequestHandler => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            await handler(req, res, next);
        } catch (error) {
            return res.status(500).json({ message: "Internal Server Error", error });
        }
    };
};
import type { Request, Response, NextFunction } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { User, type IUser } from "../model/user.model.js";
export interface AuthenticatedRequest extends Request {
    user?: IUser;
}

export const isAuth = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
        const token =req.headers.token as string;
        if (!token) {
            return res.status(401).json({ message: "No token provided" });
        }
        const decoded=await jwt.verify(token,process.env.JWT_SECRET as string) as JwtPayload ;
        if(!decoded){
            return res.status(401).json({ message: "Invalid token" });
        }
        const userId=decoded._id as string;
        const user=await User.findById(userId);
        if(!user){
            return res.status(401).json({ message: "User not found" });
        }
        req.user=user;
        next();
        
    }
    catch (error) {
        return res.status(401).json({ message: "Unauthorized" });
    }

}
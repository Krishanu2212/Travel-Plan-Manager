import { Request, Response, NextFunction } from "express";
import { SECRET_KEY } from "./config";
import jwt from "jsonwebtoken";

interface AuthRequest extends Request {
    id: number
}

export const authMW = (req: Request, res: Response, next: NextFunction) => {
    const token: string = req.headers.token as string;

    try {
        jwt.verify(token, SECRET_KEY, (err: any, decoded: any) => {
            if(decoded) {
                (req as AuthRequest).id = decoded;
                next();
            } else if(err) {
                res.status(401).json({
                    msg: "Unauthorized!",
                    error: err
                })
            }
        })
    } catch(e) {
        res.status(500).json({
            msg: "Internal Server Error!",
            error: e
        })
    }

}
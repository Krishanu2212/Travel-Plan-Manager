import { pgClient, SECRET_KEY } from "../config";
import {z} from 'zod'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { addUser, findUser } from "../db/user";

export const signup = async (req: any, res: any) => {

    const requiredBody = z.object({
        name: z.string().min(3).max(20),
        username: z.string().min(3).max(20),
        password: z.string().min(8).max(20),
    })

    const parsedBodyWithSuccess = requiredBody.safeParse(req.body);

    if(!parsedBodyWithSuccess.success) {
        res.status(411).json({
            msg: "Invalid Input",
            err: parsedBodyWithSuccess.error
        })
        return;
    }

    try {
        if(req.body) {
            const name = req.body.name;
            const username = req.body.username;
            const password = req.body.password;

            const hashedPassword = await bcrypt.hash(password, 5);

            const response = await addUser(name, username, hashedPassword);

            res.status(200).json({
                msg: "User SignedUp!",
                User_id: response.id
            })
        }
    } catch(e) {
        res.status(500).json({
            msg: "internal Server Error", 
            err: e
        })
        console.log(e);
    }

}


export const signin = async (req: any, res: any) => {
    const username = req.body.username;
    const password = req.body.password;

    try {
        const user = await findUser(username);
        console.log(user);

        const verify = await bcrypt.compare(password, user.password);

        if(verify) {
            const token = jwt.sign(user.id, SECRET_KEY);

            res.status(200).json({
                msg: "User Signed IN!",
                token: token
            })
        } else {
            res.status(401).json({
                msg: "Incorrect Password",
            })
        }
    } catch(e) {
        res.status(500).json({
            msg: "No User Found",
            error: e
        })
    } 

}
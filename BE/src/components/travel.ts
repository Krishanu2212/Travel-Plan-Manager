import { Request, Response } from "express";
import { pgClient } from "../config";
import { addTravelDB, deleteTravelDB, getTravelDB, updateTravelDB } from "../db/travel";

interface AuthRequest extends Request {
    id: number
}

export const addTravel = async (req: Request, res: Response) => {
    const user_id = (req as AuthRequest).id;
    const title = req.body.title;
    const destination_city = req.body.destination_city;
    const destination_country = req.body.destination_country;
    const start_date = req.body.start_date;
    const end_date = req.body.end_date;
    const budget = req.body.budget;

    try {        
        const response = await addTravelDB(user_id, title, destination_city, destination_country, start_date, end_date, budget);

        res.status(200).json({
            msg: "Travel Plan Added",
            travel_plan_id: response.id
        })
    } catch(e) {
        res.status(500).json({
            msg: "Internal Server Error",
            error: e
        })
    }
}

export const getTravel = async (req: Request, res: Response) => {
    const user_id = (req as AuthRequest).id;

    try {        
        const response = await getTravelDB(user_id);

        res.status(200).json({
            msg: "Travel Plans",
            travel_plans: response
        })
    } catch(e) {
        res.status(500).json({
            msg: "Internal Server Error",
            error: e
        })
    }
}

export const updateTravel = async (req: Request, res: Response) => {
    const user_id = (req as AuthRequest).id;

    const travel_plan_id = req.params.travel_plan_id!;

    const title = req.body.title;
    const destination_city = req.body.destination_city;
    const destination_country = req.body.destination_country;
    const start_date = req.body.start_date;
    const end_date = req.body.end_date;
    const budget = req.body.budget;

    try {        
        const response = await updateTravelDB(user_id, travel_plan_id, title, destination_city, destination_country, start_date, end_date, budget);
        
        res.status(200).json({
            msg: "Travel Plan Updated!",
            travel_plans: response
        })
    } catch(e) {
        res.status(500).json({
            msg: "Internal Server Error",
            error: e
        })
    }
}

export const deleteTravel = async (req: Request, res: Response) => {
    const user_id = (req as AuthRequest).id;
    const travel_plan_id = req.params.travel_plan_id!;

    try {        
        const response = await deleteTravelDB(user_id, travel_plan_id);

        res.status(200).json({
            msg: "Travel Plan Deleted",
            travel_plans_id: response.id
        })
    } catch(e) {
        res.status(500).json({
            msg: "Internal Server Error",
            error: e
        })
    }
}
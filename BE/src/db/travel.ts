import { pgClient } from "../config";

export const addTravelDB = async (
    user_id: number,
    title: string,
    destination_city: string,
    destination_country: string,
    start_date: string,
    end_date: string,
    budget: number
) => {
    const insertQuery = "INSERT INTO travel_plans (user_id, title, destination_city, destination_country, start_date, end_date, budget) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id;";
            
    const response = await pgClient.query(insertQuery, [user_id, title, destination_city, destination_country, start_date, end_date, budget]);

    return response.rows[0];
    
}

export const getTravelDB = async (
    user_id: number
) => {
    const getQuery = "SELECT * FROM travel_plans WHERE user_id = $1;";
        
    const response = await pgClient.query(getQuery, [user_id]);

    return response.rows;
    
}

export const updateTravelDB = async (
    user_id: number,
    travel_plan_id: string,
    title: string,
    destination_city: string,
    destination_country: string,
    start_date: string,
    end_date: string,
    budget: number
) => {
    const updateQuery = "UPDATE travel_plans SET title = $1, destination_city = $2, destination_country = $3, start_date = $4, end_date = $5, budget = $6 WHERE id = $7 AND user_id = $8 RETURNING *;";
        
    const response = await pgClient.query(updateQuery, [title, destination_city, destination_country, start_date, end_date, budget, travel_plan_id, user_id]);

    return response.rows;
    
}

export const deleteTravelDB = async (
    user_id: number,
    travel_plan_id: string
) => {
    const deleteQuery = "DELETE FROM travel_plans WHERE id = $1 AND user_id = $2 RETURNING id;";
        
    const response = await pgClient.query(deleteQuery, [travel_plan_id, user_id]);

    return response.rows[0];
    
}
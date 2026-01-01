import { pgClient } from "../config";

export const addUser = async (name: string, username: string, hashedPassword: string) => {
    const insertUserQuery = "INSERT INTO users(name, username, password) VALUES ($1, $2, $3) RETURNING *;"

    const response = await pgClient.query(insertUserQuery, [name, username, hashedPassword]);

    return response.rows[0]
}

export const findUser = async (username: string) => {
    const findUserQuery = "SELECT * FROM users WHERE username = $1;";
    
    const user = await pgClient.query(findUserQuery, [username]);

    return user.rows[0];
}
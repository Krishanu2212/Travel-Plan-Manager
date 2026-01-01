import { pgClient } from "../config";

export const setUp = async () => {
    pgClient.query('BEGIN');

    const refresh = "DROP TABLE users, travel_plans";

    await pgClient.query(refresh);

    const createUser = "CREATE TABLE users(id SERIAL PRIMARY KEY, name VARCHAR(50) NOT NULL, username VARCHAR(50) UNIQUE NOT NULL, password VARCHAR(255) NOT NULL)"

    await pgClient.query(createUser);

    const createTRAVEL = "CREATE TABLE travel_plans(id SERIAL PRIMARY KEY, user_id INTEGER NOT NULL, title VARCHAR(50) NOT NULL, destination_city VARCHAR(50) NOT NULL,  destination_country VARCHAR(50) NOT NULL, start_date DATE NOT NULL, end_date DATE NOT NULL, budget NUMERIC, FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE)"

    await pgClient.query(createTRAVEL);

    console.log('user and travel_plans table created');

    pgClient.query('COMMIT');
}
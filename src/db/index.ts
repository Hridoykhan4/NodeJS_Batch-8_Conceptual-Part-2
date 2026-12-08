import { Pool } from "pg";
import config from "../config";

export const pool = new Pool({
    connectionString: config.connection_string
})


const createTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(25) CHECK (role IN ('admin', 'member')) DEFAULT  'member',

        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
    );

    `;

export const initDB = async() => {
    try{
        await pool.query(createTableQuery);
        console.log('DATABASE Table Created');
    }
    catch(err){
        console.log(err);
    }
}
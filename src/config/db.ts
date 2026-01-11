import {Pool} from "pg"
import config from "."


export const pool = new Pool({
    connectionString: `${config.connections_string}`
})


const initDb = async () =>{
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(100) UNIQUE NOT NULL,
            password TEXT,
            phone VARCHAR (15),
            role VARCHAR (100) NOT NULL
        )`)

        await pool.query(`
            CREATE TABLE IF NOT EXISTS vehicles (
            id SERIAL PRIMARY KEY,
            vehicle_name TEXT NOT NULL,
            type VARCHAR(10) NOT NULL CHECK (type IN ('car', 'bike', 'van', 'SUV')),
            registration_number TEXT UNIQUE NOT NULL,
            daily_rent_price NUMERIC(10, 2) NOT NULL CHECK (daily_rent_price > 0),
            availability_status VARCHAR(10) NOT NULL DEFAULT 'available' CHECK (availability_status IN ('available', 'booked'))
        )
            `)
}

export default initDb;
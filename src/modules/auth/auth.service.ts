import bcrypt from "bcryptjs";
import { pool } from "../../config/db";
import jwt from 'jsonwebtoken';
import config from "../../config";

const signUp = async (payload: Record<string, unknown>) => {
    const { email, password, role, name, phone } = payload;

    if (!email || !password) throw new Error("Email & password required");

    const isExist = await pool.query(`SELECT 1 FROM users WHERE email = $1`, [email])

    if (isExist.rows.length) throw new Error("User already exists")

    const hashedPassword = await bcrypt.hash(password as string, 10)

    const result = await pool.query(`
        INSERT INTO users (email, password, role, name, phone) VALUES ($1, $2, $3 ,$4, $5) RETURNING id, email, role, name, phone
        `, [email, hashedPassword, role, name, phone])

    return result;
}


const signin = async (payload: Record<string, unknown>) => {
    const { email, password } = payload;

    if (!email || !password) throw new Error("Email and password required")

    const result = await pool.query(`
        SELECT * FROM users WHERE email = $1
        `, [email])

    if (result.rows.length === 0) {
        return null;
    }

    const user = result.rows[0]

    const match = await bcrypt.compare(password as string, user.password)

    if (!match) {
        return null;
    }


   
    const token = jwt.sign({ 
        id : user.id,
        name: user.name, 
        email: user.email,
        role : user.role }, 
        config.jwtSecret as string, {
        expiresIn: "7d",
    })

    console.log(token)
    return {token, user}


}


export const authService = {
    signUp,
    signin
}
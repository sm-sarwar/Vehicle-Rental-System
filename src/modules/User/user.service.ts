import { pool } from "../../config/db"

const getUsers = async () => {
    const result = await pool.query(`SELECT * FROM users`)
    return result;
}

const updateUser = async (name: string, email: string, role: string, id: string) =>{
    const result = await pool.query(`UPDATE users SET name = $1, email = $2, role = $3 WHERE id = $4 RETURNING *`, [name, email, role, id])
    return result;
}


const deleteUser = async (id : string ) =>{
    const result = await pool.query(`DELETE FROM users WHERE id = $1 RETURNING *`, [id])
    return result;
}

export const userService = {
    getUsers,
    updateUser,
    deleteUser
}
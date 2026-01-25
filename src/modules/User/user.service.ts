import { pool } from "../../config/db"

const getUsers = async () => {
    const result = await pool.query(`SELECT * FROM users`)
    return result;
}

const updateUser = async (
  loggedInUser: any,
  targetUserId: string,
  payload: { email: string; name: string; role: string }
) => {

  if (
    loggedInUser.role === "customer" &&
    loggedInUser.id !== targetUserId
  ) {
    throw new Error("You cannot update other users");
  }

  
  if (loggedInUser.role === "customer" && payload.role) {
    throw new Error("You cannot change role");
  }

  const result = await pool.query(
    `
    UPDATE users
    SET email = $1, name = $2, role = $3
    WHERE id = $4
    RETURNING id, name, email, role
    `,
    [payload.email, payload.name, payload.role, targetUserId]
  );

  return result.rows[0];
};




const deleteUser = async (id : string ) =>{
    const result = await pool.query(`DELETE FROM users WHERE id = $1 RETURNING *`, [id])

    if(result.rows.length === 0) throw new Error ("user not found")
        
    return result;
}

export const userService = {
    getUsers,
    updateUser,
    deleteUser
}
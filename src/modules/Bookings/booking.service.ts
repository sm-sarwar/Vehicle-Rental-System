import { pool } from "../../config/db";

const addBooking = async (payload: Record<string, unknown>) => {
    const { customer_id, vehicle_id, rent_start_date, rent_end_date,total_price,status } = payload;

    const result = await pool.query(`INSERT INTO Bookings (customer_id, vehicle_id, rent_start_date, rent_end_date,total_price,status) values ($1,$2,$3,$4,$5,$6) RETURNING*`, [customer_id, vehicle_id, rent_start_date, rent_end_date,total_price,status])
    return result;
}

const getAllBookings = async () =>{
    const result = await pool.query(`SELECT * FROM Bookings`)
    return result;

}




export const bookingService = {
    addBooking,
    getAllBookings
}
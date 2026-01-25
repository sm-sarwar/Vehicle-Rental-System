import { Request, Response } from "express";
import { bookingService } from "./booking.service";

const addBookings = async (req: Request, res : Response) =>{

    try{
        const result = await bookingService.addBooking(req.body)

        res.status(200).json({
            success: true,
            message : "Booking Successfully added",
            data : result.rows[0]
        })

    } catch (err: any) {
        res.status(500).json({
            success : false,
            message : err.message
        })
    }
}


const getAllBookings = async(req : Request , res : Response ) =>{
    try{
        const result = await bookingService.getAllBookings()

        if(result.rows.length === 0) {
            return res.status(404).json({
                success : true,
                message : "Data not found"
            })
        }

        res.status(200).json({
            success : true,
            message : "Data fetched successfully",
            data : result.rows
        })

    } catch (err: any) {
        res.status(500).json({
            success : false,
            message : err.message
        })

    }
}

export const bookingController = {
    addBookings,
    getAllBookings
}
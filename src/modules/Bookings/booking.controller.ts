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


const getBookings = async(req : Request , res : Response ) =>{
    const isAdmin = req.user?.role === "admin";
    try{
        const result = await bookingService.getBookings(isAdmin, req.user?.id)

        if(result.length === 0) {
            return res.status(404).json({
                success : true,
                message : "Data not found"
            })
        }

        res.status(200).json({
            success : true,
            message : "Data fetched successfully",
            data : result
        })

    } catch (err: any) {
        res.status(500).json({
            success : false,
            message : err.message
        })

    }
}



const updateBookings = async (req: Request, res: Response) =>{
    try{
        const bookingId = parseInt(req.params.bookingId as string);
        const user = {id: req.user?.id, role: req.user?.role};
        const updatedBooking = await bookingService.updateBookings(
    bookingId,
    req.body.status,
    user
  );

  res.status(200).json({
    success : true,
    message : req.body.status === "cancelled"
        ? "Booking cancelled successfully"
        : "Booking marked as returned. Vehicle is now available",
    data: updatedBooking,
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
    getBookings,
    updateBookings
}
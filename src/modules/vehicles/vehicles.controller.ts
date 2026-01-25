import { Request, Response } from "express"
import { vehicleService } from "./vehicles.service"

const addVehicles = async (req : Request, res : Response) => {
    try{
        const result = await vehicleService.addVehicles(req.body)
        res.status(201).json({
            success: true,
            message: "Vehicle added successfully",
            data : result.rows[0]

        })

    }catch(err: any ){
        res.status(500).json({
            success: false,
            message: err.message
        }) 
    }
}

const getVehicles = async (req : Request, res : Response) => {

    try{
        const result = await vehicleService.getVehicles()

        if(result.rows.length === 0) {
            return res.status(404).json({
                success : false,
                message : "Data Not Found"
            })
        }

        res.status (200).json({
            success : true,
            message : "Vehicles fatched successfully",
            data : result.rows
        })

    } catch (err : any) {
        res.status(200).json({
            success : false,
            message : err.message
        })
    }

}

const getVehiclesById = async (req: Request, res : Response) => {
    const { vehicleId } = req.params

    try{
        const result = await vehicleService.getVehiclesById(vehicleId as string);

        if(result.rows.length === 0){
            return res.status(404).json({
                success : false,
                message : 'Data Not Found'
            })
        }
        res.status (200).json({
            success : true,
            message : "Vehicles fetched successfully",
            data : result.rows[0]
        })

    } catch (err: any) {
        res.status(500).json({
            success : false,
            message : err.message
        })

    }

}

const updateVehicles = async (req : Request, res : Response) => {

    const { vehicle_name, type, registration_number, daily_rent_price, availability_status } = req.body

    try{
        const result = await vehicleService.updateVehicles(vehicle_name, type, registration_number, daily_rent_price,availability_status, req.params.vehicleId as string )

        if(result.rows.length ===0) {
            return res.status(404).json({
                success : false,
                message : 'Data not found for update'
            })
        }

        res.status(200).json({
            success : true,
            message : "Successfully updated",
            data : result.rows[0]
        })


    } catch (err: any){
        res.status(500).json({
            success : false,
            message : err.message
        })
    }
}

const deleteVehicles =async (req: Request, res: Response) =>{
    try{
        const result = await vehicleService.deleteVehicles(req.params.vehicleId as string)
        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "user not found"
            })
        } else {
            res.status(200).json({
                success: true,
                message: "user deleted successfully"
            })
        }

    } catch(err: any) {
        res.status(500).json({
            success: true,
            message: err.message
        })
    }
}




export const vehiclesControllers = {
    addVehicles,
    getVehicles,
    getVehiclesById,
    updateVehicles,
    deleteVehicles

}

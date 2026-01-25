import express from "express"
import { vehiclesControllers } from "./vehicles.controller";

const router = express.Router()


router.post('/vehicles',vehiclesControllers.addVehicles)

router.get('/vehicles',vehiclesControllers.getVehicles)

router.get ('/vehicles/:vehicleId', vehiclesControllers.getVehiclesById)

router.put ('/vehicles/:vehicleId', vehiclesControllers.updateVehicles)

router.delete('/vehicles/:vehicleId',vehiclesControllers.deleteVehicles)

export const vehicleRoutes = router;

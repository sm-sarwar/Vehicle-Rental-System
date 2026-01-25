import express from "express"
import { vehiclesControllers } from "./vehicles.controller";
import auth from "../../middleware/auth";

const router = express.Router()


router.post('/vehicles', auth("admin"), vehiclesControllers.addVehicles)

router.get('/vehicles',vehiclesControllers.getVehicles)

router.get ('/vehicles/:vehicleId', vehiclesControllers.getVehiclesById)

router.put ('/vehicles/:vehicleId', auth("admin"), vehiclesControllers.updateVehicles)

router.delete('/vehicles/:vehicleId', auth("admin") ,vehiclesControllers.deleteVehicles)

export const vehicleRoutes = router;

import express, { Request, Response } from 'express'
import initDb, { pool } from './config/db'
import { userRoutes } from './modules/User/user.routes'
import { vehicleRoutes } from './modules/vehicles/vehicles.routes'
import { bookingsRoutes } from './modules/Bookings/booking.routes'
import { authRoutes } from './modules/auth/auth.routes'

const app = express()

initDb()

// Parser 
app.use(express.json())

// user routes 
app.use('/api/v1/', userRoutes)

// vehicle routes 
app.use('/api/v1',vehicleRoutes)


// booking routes
app.use('/api/v1',bookingsRoutes)


// auth route 
app.use('/api/v1/auth',authRoutes)


app.get('/', (req: Request, res: Response) => {
    res.send('Vehicle Rental system backend is running successfully')
})

app.use((req: Request, res: Response) => {
    res.status(404).json({
        success: false,
        message: 'Rout Not Found',
        path: req.path
    })
})

export default app;
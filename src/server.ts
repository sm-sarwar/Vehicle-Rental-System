import express, { Request, Response } from 'express'
import initDb from './config/db'




const app = express()
const port = 5000


initDb()

// Parser 
app.use(express.json())

app.get('/', (req : Request, res: Response) => {
  res.send('Vehicle Rental system backend is running successfully')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})


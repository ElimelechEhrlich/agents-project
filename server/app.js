import express from 'express'
import authRouter from './routes/authR.js'
import reportsRouter from './routes/reportsR.js'
import adminRouter from './routes/adminR.js'
import { config } from 'dotenv'
config()

const app = express()
const port = process.env.PORT
app.use(express.json())


app.use('/auth', authRouter)
app.use('/reports', reportsRouter)
app.use('/admin/users', adminRouter)

try {
    app.listen(port, () => {
        console.log(`server runing on http://localhost:${port}...`)
    })
} catch (error) {
    console.log(error)
}
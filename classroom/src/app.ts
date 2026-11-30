
import express, { type Request, type Response} from "express"
import helmet from "helmet"
import classRouter from "./class.routes.js"


const app = express()
app.use(express.json())
app.use(helmet())


app.get("/", (req, res)=>{
    res.send("Welcome")
})
app.use('/class', classRouter)

export default app







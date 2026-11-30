import express from "express"

const classRouter = express.Router()


classRouter.get("/", (req, res)=>{

    res.send("Hello class")
})

export default classRouter
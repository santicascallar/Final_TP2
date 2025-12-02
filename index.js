import express from "express"
import route from "./src/routes/routes.js"
import dotenv from "dotenv";

dotenv.config()

const app = express()
const PORT = process.env.PORT || 8080;

app.use(express.urlencoded({extended: true}))
app.use(express.json())

app.use("/corredores", route)

app.listen(PORT, () => console.log("Server running..."))
import express from "express"
import corredorController from "../controller/corredorController.js"
import validateMiddleware from "../middleware/validate.middleware.js"

const router = express.Router()

router.get("/", corredorController.getCorredores)
router.post("/", validateMiddleware.validatePost, corredorController.postCorredores)

export default router
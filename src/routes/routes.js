import express from "express"
import userController from "../controller/userController.js"

const router = express.Router()

router.get("/", userController.getUsuarios)
router.post("/", userController.postUsuarios)
router.put("/:id", userController.putUsuarios)
router.patch("/:id", userController.patchUsuarios)
router.delete("/delete/:id", userController.deleteUsuarios)

export default router
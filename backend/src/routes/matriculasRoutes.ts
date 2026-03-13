import { Router } from "express"
import { listarMatriculas, crearMatricula } from "../controllers/matriculasController"

const router = Router()

router.get("/", listarMatriculas)
router.post("/", crearMatricula)

export default router
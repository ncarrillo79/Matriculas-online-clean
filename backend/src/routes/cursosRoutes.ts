import { Router } from "express"
import { getCursos } from "../controllers/cursosController"

const router = Router()

router.get("/", getCursos)

export default router
import { Request, Response } from "express"
import { listarCursosService } from "../services/cursosService"

export const getCursos = (req: Request, res: Response) => {
  const cursos = listarCursosService()
  res.json(cursos)
}
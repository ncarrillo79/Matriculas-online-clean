import { Request, Response } from "express"
import { listarMatriculasService, crearMatriculaService } from "../services/matriculasService"

export const listarMatriculas = (req: Request, res: Response) => {
  const matriculas = listarMatriculasService()
  res.json(matriculas)
}

export const crearMatricula = (req: Request, res: Response) => {
  const nuevaMatricula = crearMatriculaService(req.body)
  res.json(nuevaMatricula)
}
import { getMatriculas, guardarMatricula } from "../repositories/matriculasRepository"

export const listarMatriculasService = () => {
  return getMatriculas()
}

export const crearMatriculaService = (data: any) => {
  return guardarMatricula(data)
}
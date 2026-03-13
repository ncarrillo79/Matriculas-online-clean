import { getCursos } from "../repositories/cursosRepository"

export const listarCursosService = () => {
  return getCursos()
}
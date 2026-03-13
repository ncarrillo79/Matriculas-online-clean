import fs from "fs";
import path from "path";

const filePath = path.join(__dirname, "../data/cursos.json");

export const getCursos = () => {
  const data = fs.readFileSync(filePath, "utf8");
  return JSON.parse(data);
};
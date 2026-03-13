import fs from "fs";
import path from "path";

const filePath = path.join(__dirname, "../data/matriculas.json");

export const getMatriculas = () => {
  const data = fs.readFileSync(filePath, "utf8");
  return JSON.parse(data);
};

export const guardarMatricula = (data: any) => {
  const matriculas = getMatriculas();

  const nuevaMatricula = {
    id: Date.now(),
    ...data,
    fecha: new Date().toISOString().split("T")[0]
  };

  matriculas.push(nuevaMatricula);

  fs.writeFileSync(filePath, JSON.stringify(matriculas, null, 2));

  return nuevaMatricula;
};
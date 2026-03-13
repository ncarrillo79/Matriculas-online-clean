Projeto: Sistema de Matrículas Online

Versão Clean Architecture

Este projeto demonstra uma arquitetura backend profissional dividida em camadas:

Controllers
Recebem requisições HTTP

Services
Contêm regras de negócio

Repositories
Acessam dados (JSON ou banco)

Models
Definem estruturas de dados

Routes
Definem endpoints da API

Esta separação facilita manutenção e escalabilidade do sistema.

Tecnologias:

Frontend
Vue.js 3

Backend
Node.js
Express
TypeScript

Persistência
JSON Mock DataProjeto: Sistema de Matrículas Online

Versão Clean Architecture

Este projeto demonstra uma arquitetura backend profissional dividida em camadas:

Controllers
Recebem requisições HTTP

Services
Contêm regras de negócio

Repositories
Acessam dados (JSON ou banco)

Models
Definem estruturas de dados

Routes
Definem endpoints da API

Esta separação facilita manutenção e escalabilidade do sistema.

Tecnologias:

Frontend
Vue.js 3

Backend
Node.js
Express
TypeScript

Persistência
JSON Mock Data

▶ Rodar o Backend
npm run dev

Se tudo estiver correto aparecerá:
Servidor rodando em http://localhost:3000

💻 Instalação do Frontend
Abra outro terminal e entre na pasta:
cd frontend

Instale as dependências:

npm install

▶ Rodar o Frontend
Execute:
npm run dev

A aplicação estará disponível em:
http://localhost:5173

🌐 Rotas da aplicação
Frontend

Página inicial:

http://localhost:5173

Formulário de matrícula:

http://localhost:5173/matricula

Painel administrador:

http://localhost:5173/admin
🔌 API REST
Listar cursos
GET /cursos

Resposta:

[
  {
    "id": 1,
    "nombre": "Introdução ao JavaScript",
    "descripcion": "Curso básico de programação",
    "proxima_fecha": "2026-04-10"
  }
]
Listar matrículas
GET /matriculas
Criar matrícula
POST /matriculas

Body:

{
  "nombre": "João Silva",
  "email": "joao@email.com",
  "telefono": "11999999999",
  "curso_id": 1
}

Resposta:

{
  "success": true,
  "message": "Matrícula registrada com sucesso"
}
🧪 Base de dados simulada

Este projeto utiliza arquivos JSON como base de dados simulada.

Arquivos:

backend/src/data/cursos.json
backend/src/data/matriculas.json

Esses arquivos são lidos e atualizados pelo backend.

Isso permite executar o projeto sem instalar banco de dados.

📁 Estrutura dos dados
Cursos
{
  "id": 1,
  "nombre": "Vue.js",
  "descripcion": "Curso de frontend",
  "proxima_fecha": "2026-04-20"
}
Matrículas
{
  "id": 1,
  "nombre": "Maria Souza",
  "email": "maria@email.com",
  "telefono": "21999999999",
  "curso_id": 2,
  "fecha": "2026-03-12"
}
🔒 Validação de dados

O backend utiliza DTO + middleware de validação para garantir integridade dos dados.

Exemplo de validações:

✔ Nome obrigatório
✔ Email válido
✔ Curso obrigatório
✔ Tipagem TypeScript


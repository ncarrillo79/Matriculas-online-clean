<template>

<div class="card">

  <h2>Matrículas</h2>

  <table>

    <thead>
      <tr>
        <th>Alumno</th>
        <th>Email</th>
        <th>Teléfono</th>
        <th>Curso</th>
        <th>Fecha</th>
      </tr>
    </thead>

    <tbody>

      <tr v-for="m in matriculas" :key="m.id">

        <td>{{ m.nombre }}</td>
        <td>{{ m.email }}</td>
        <td>{{ m.telefono }}</td>
        <td>{{ obtenerNombreCurso(m.curso_id) }}</td>
        <td>{{ formatearFecha(m.fecha) }}</td>

      </tr>

    </tbody>

  </table>

</div>

</template>

<script lang="ts">
import { defineComponent } from "vue";

interface Matricula{
id:number
nombre:string
email:string
telefono:string
curso_id:number
fecha:string
}

interface Curso{
id:number
nombre:string
}

export default defineComponent({

data(){

return{
matriculas:[] as Matricula[],
cursos:[] as Curso[]
}

},

async mounted(){

const resMatriculas = await fetch("http://localhost:3000/matriculas")
this.matriculas = await resMatriculas.json()

const resCursos = await fetch("http://localhost:3000/cursos")
this.cursos = await resCursos.json()

},

methods:{

obtenerNombreCurso(id:number){

const curso = this.cursos.find(c => c.id === id)

return curso ? curso.nombre : "Curso"

},

formatearFecha(fecha:string){

if(!fecha) return "-"

const d = new Date(fecha)

return d.toLocaleDateString("pt-BR")

}

}

})
</script>

<style scoped>

.card{
background:white;
padding:25px;
border-radius:10px;
box-shadow:0 6px 20px rgba(0,0,0,0.08);
}

h2{
margin-bottom:20px;
font-size:22px;
}

table{
width:100%;
border-collapse:collapse;
}

th{
background:#f3f5f7;
padding:12px;
text-align:left;
font-weight:600;
}

td{
padding:12px;
border-top:1px solid #eee;
}

tr:hover{
background:#fafafa;
}

</style>
<template>

<div class="card">

  <h2>Cursos</h2>

  <table>

    <thead>

      <tr>
        <th>Curso</th>
        <th>Descripción</th>
        <th>Próxima fecha</th>
      </tr>

    </thead>

    <tbody>

      <tr v-for="c in cursos" :key="c.id">

        <td>{{ c.nombre }}</td>
        <td>{{ c.descripcion }}</td>
        <td>{{ formatearFecha(c.proxima_fecha) }}</td>

      </tr>

    </tbody>

  </table>

</div>

</template>

<script lang="ts">
import { defineComponent } from "vue";

interface Curso{
id:number
nombre:string
descripcion:string
proxima_fecha:string
}

export default defineComponent({

data(){

return{
cursos:[] as Curso[]
}

},

async mounted(){

const res = await fetch("http://localhost:3000/cursos")

this.cursos = await res.json()

},

methods:{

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
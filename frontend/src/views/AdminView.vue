<template>
  <div class="admin-container">

    <h1 class="title">Panel Administrador</h1>

    <div class="grid">

      <AdminMatriculas />

      <AdminCursos />

    </div>

  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import AdminMatriculas from "../components/AdminMatriculas.vue";
import AdminCursos from "../components/AdminCursos.vue";

export default defineComponent({
  name: "AdminView",
  components: {
    AdminMatriculas,
    AdminCursos
  }
});
</script>

<style scoped>

.admin-container{
  max-width:1100px;
  margin:auto;
  padding:40px 20px;
}

.title{
  text-align:center;
  margin-bottom:40px;
  font-size:32px;
  font-weight:600;
}

.grid{
  display:grid;
  grid-template-columns:1fr;
  gap:40px;
}

</style>
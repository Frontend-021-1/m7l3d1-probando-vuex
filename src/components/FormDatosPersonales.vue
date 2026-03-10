<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex';

const store = useStore()

const nombre = computed(() => store.state.formulario.nombre)
const email = computed(() => store.state.formulario.email)
const edad = computed(() => store.state.formulario.edad)

const handleActualizar = (campo, valor) => store.dispatch('actualizarCampo', { campo, valor })
</script>

<template>
  <div>
    <div class="mb-3">
      <label for="nombre" class="form-label">Nombre</label>
      <input type="text" class="form-control" id="nombre" :value="nombre"
        @input="handleActualizar('nombre', $event.target.value)">
    </div>
    <div class="mb-3">
      <label for="email" class="form-label">Email</label>
      <input type="email" class="form-control" id="email" :value="email"
        @input="handleActualizar('email', $event.target.value)">
    </div>
    <div class="mb-3">
      <label for="edad" class="form-label">Edad</label>
      <input type="number" class="form-control" id="edad" :value="edad"
        @input="handleActualizar('edad', $event.target.value)">
    </div>
  </div>
</template>

<style scoped></style>
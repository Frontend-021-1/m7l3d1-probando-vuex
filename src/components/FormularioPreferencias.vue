<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex';

const store = useStore()

const hobby = computed(() => store.state.formulario.hobby)
const colorFavorito = computed(() => store.state.formulario.colorFavorito)
const bandaFavorita = computed(() => store.state.formulario.bandaFavorita)

const handleActualizar = (campo, valor) => store.dispatch('actualizarCampo', { campo, valor })
</script>

<template>
  <div>
    <div class="mb-3">
      <label for="hobby" class="form-label">Hobby</label>
      <input type="text" class="form-control" id="hobby" :value="hobby"
        @input="handleActualizar('hobby', $event.target.value)">
    </div>
    <div class="mb-3">
      <label for="colorFavorito" class="form-label">Color Favorito</label>
      <input type="text" class="form-control" id="colorFavorito" :value="colorFavorito"
        @input="handleActualizar('colorFavorito', $event.target.value)">
    </div>
    <div class="mb-3">
      <label for="bandaFavorita" class="form-label">Banda Favorita</label>
      <input type="text" class="form-control" id="bandaFavorita" :value="bandaFavorita"
        @input="handleActualizar('bandaFavorita', $event.target.value)">
    </div>
    <div class="text-center">
      <button type="submit" class="btn btn-primary">Enviar Formulario</button>
    </div>
  </div>
</template>

<style scoped></style>
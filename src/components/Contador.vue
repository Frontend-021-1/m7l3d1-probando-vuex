<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
const store = useStore()

// definir constante reactiva de algun elemento del store
const contador = computed(() => store.state.contador)
const warningContador = computed(() => store.state.warningContador)

const contadorDuplicado = computed(() => store.getters.duplicar)

const aumentarContador = () => store.dispatch('incrementar')
const decrementarContador = () => store.dispatch('decrementar')
</script>

<template>
  <div>
    <h1 class="display-1 border-bottom">Probando Vuex</h1>
    <h2 class="display-2">Contador en: {{ contador }}</h2>
    <h3 class="display-4">Contador duplicado: {{ contadorDuplicado }}</h3>
    <p class="text-danger small" v-if="warningContador">{{ warningContador }}</p>
    <div class="d-flex gap-2 justify-content-center">
      <button class="btn btn-primary" @click="aumentarContador">Incrementar</button>
      <button class="btn btn-warning" @click="decrementarContador">Decrementar</button>
    </div>
  </div>
</template>

<style scoped></style>
<script setup>
import { computed, ref } from 'vue'
import { useStore } from 'vuex';
import FormDatosPersonales from './FormDatosPersonales.vue';
import FormularioPreferencias from './FormularioPreferencias.vue';

const store = useStore()
const contador = computed(() => store.state.contador)

const pasoActual = ref(1)

const enviarFormulario = () => {
  console.log('Formulario:', store.state.formulario)
}
</script>

<template>
  <div>
    <form class="text-start" @submit.prevent="enviarFormulario">
      <h4>Formulario de múltiples pasos</h4>
      <!-- paso 1: datos personales -->
      <component :is="pasoActual === 1 ? FormDatosPersonales : FormularioPreferencias"></component>

      <button type="button" class="btn btn-primary btn-sm" @click="pasoActual > 1 ? pasoActual-- : pasoActual = 1"
        :disabled="pasoActual === 1">Anterior</button>
      <button type="button" class="btn btn-primary btn-sm" @click="pasoActual < 2 ? pasoActual++ : pasoActual = 1"
        :disabled="pasoActual === 2">Siguiente</button>
    </form>

    <h3>Contador: {{ contador }}</h3>
  </div>
</template>

<style scoped></style>
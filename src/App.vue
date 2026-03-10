<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex';
import Contador from './components/Contador.vue';
import Formulario from './components/Formulario.vue';

// definir instancia de nuestro store
const store = useStore()

</script>

<template>
  <main class="container my-4 text-center">
    <Contador />

    <hr class="my-4">

    <Formulario />
  </main>
</template>

<style scoped></style>

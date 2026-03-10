import { createStore } from 'vuex';

const store = createStore({
  state: {
    contador: 0,
    warningContador: null,
    formulario: {
      nombre: '',
      email: '',
      edad: null,
      hobby: '',
      colorFavorito: '',
      bandaFavorita: '',
    },
  },
  mutations: {
    INCREMENTAR(state) {
      state.contador++;
    },
    DECREMENTAR(state) {
      state.contador--;
    },
    SET_WARNING_CONTADOR(state, mensaje) {
      state.warningContador = mensaje;
    },
    RESET_WARNING_CONTADOR(state) {
      state.warningContador = null;
    },
    ACTUALIZAR_CAMPO(state, { campo, valor }) {
      state.formulario[campo] = valor;
    },
  },
  actions: {
    incrementar({ commit }) {
      if (this.state.contador >= 100) {
        commit('SET_WARNING_CONTADOR', 'El contador alcanzó su máximo (100)');
        return;
      } else {
        commit('RESET_WARNING_CONTADOR');
        commit('INCREMENTAR');
      }
    },
    decrementar({ commit }) {
      if (this.state.contador <= 0) {
        commit('SET_WARNING_CONTADOR', 'El contador alcanzó su mínimo (0)');
        return;
      } else {
        commit('RESET_WARNING_CONTADOR');
        commit('DECREMENTAR');
      }
    },
    actualizarCampo({ commit }, payload) {
      commit('ACTUALIZAR_CAMPO', payload);
    },
  },
  getters: {
    duplicar(state) {
      return state.contador * 2;
    },
  },
});

export default store;

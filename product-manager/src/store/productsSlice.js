import { createSlice } from '@reduxjs/toolkit'

const formInicial = {
  id: '',
  nome: '',
  categoria: '',
  unidade: '',
  peso: '',
  largura: '',
  altura: '',
  profundidade: '',
  volume: '',
  tipoRecipiente: '',
  precoUnitario: '',
}

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    form: { ...formInicial },
    lista: [],
  },
  reducers: {
    atualizarCampo(state, action) {
      const { campo, valor } = action.payload
      state.form[campo] = valor
    },
    adicionarProduto(state, action) {
      state.lista.push(action.payload)
    },
    limparFormulario(state) {
      state.form = { ...formInicial }
    },
  },
})

export const { atualizarCampo, adicionarProduto, limparFormulario } = productsSlice.actions
export default productsSlice.reducer

import { useDispatch, useSelector } from 'react-redux'
import { atualizarCampo, adicionarProduto, limparFormulario } from '../store/productsSlice'

export default function ProductForm() {
  const dispatch = useDispatch()
  const form = useSelector((state) => state.products.form)

  const handleChange = (e) => {
    dispatch(atualizarCampo({ campo: e.target.name, valor: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.nome || !form.id) {
      alert('Preencha pelo menos o ID e o Nome do produto.')
      return
    }
    dispatch(adicionarProduto({ ...form }))
    dispatch(limparFormulario())
  }

  return (
    <div className="bg-white rounded shadow p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">Novo Produto</h2>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">

          <div>
            <label className="block text-sm text-gray-600 mb-1">ID / SKU</label>
            <input name="id" value={form.id} onChange={handleChange}
              className="w-full border rounded px-3 py-2 text-sm" placeholder="ex: SKU-001" />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm text-gray-600 mb-1">Nome</label>
            <input name="nome" value={form.nome} onChange={handleChange}
              className="w-full border rounded px-3 py-2 text-sm" placeholder="Nome do produto" />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Categoria</label>
            <input name="categoria" value={form.categoria} onChange={handleChange}
              className="w-full border rounded px-3 py-2 text-sm" placeholder="ex: Embalagem" />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Unidade</label>
            <input name="unidade" value={form.unidade} onChange={handleChange}
              className="w-full border rounded px-3 py-2 text-sm" placeholder="UN / CX / KG" />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Peso (kg)</label>
            <input name="peso" value={form.peso} onChange={handleChange} type="number" min="0" step="any"
              className="w-full border rounded px-3 py-2 text-sm" placeholder="0.000" />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Largura (cm)</label>
            <input name="largura" value={form.largura} onChange={handleChange} type="number" min="0" step="any"
              className="w-full border rounded px-3 py-2 text-sm" placeholder="0.0" />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Altura (cm)</label>
            <input name="altura" value={form.altura} onChange={handleChange} type="number" min="0" step="any"
              className="w-full border rounded px-3 py-2 text-sm" placeholder="0.0" />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Profundidade (cm)</label>
            <input name="profundidade" value={form.profundidade} onChange={handleChange} type="number" min="0" step="any"
              className="w-full border rounded px-3 py-2 text-sm" placeholder="0.0" />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Volume (m³)</label>
            <input name="volume" value={form.volume} onChange={handleChange} type="number" min="0" step="any"
              className="w-full border rounded px-3 py-2 text-sm" placeholder="0.000" />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Tipo de Recipiente</label>
            <input name="tipoRecipiente" value={form.tipoRecipiente} onChange={handleChange}
              className="w-full border rounded px-3 py-2 text-sm" placeholder="ex: Caixa, Saco" />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Preço Unitário (R$)</label>
            <input name="precoUnitario" value={form.precoUnitario} onChange={handleChange} type="number" min="0" step="any"
              className="w-full border rounded px-3 py-2 text-sm" placeholder="0,00" />
          </div>

        </div>

        <div className="flex gap-3 mt-5">
          <button type="submit"
            className="bg-blue-600 text-white px-5 py-2 rounded text-sm hover:bg-blue-700">
            Cadastrar
          </button>
          <button type="button" onClick={() => dispatch(limparFormulario())}
            className="bg-gray-200 text-gray-700 px-5 py-2 rounded text-sm hover:bg-gray-300">
            Limpar
          </button>
        </div>
      </form>
    </div>
  )
}

import { useSelector } from 'react-redux'

export default function ProductTable() {
  const lista = useSelector((state) => state.products.lista)

  if (lista.length === 0) {
    return (
      <div className="bg-white rounded shadow p-6 text-center text-gray-400 text-sm">
        Nenhum produto cadastrado ainda.
      </div>
    )
  }

  return (
    <div className="bg-white rounded shadow p-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Produtos Cadastrados ({lista.length})
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 text-gray-600">
              <th className="border px-3 py-2">ID</th>
              <th className="border px-3 py-2">Nome</th>
              <th className="border px-3 py-2">Categoria</th>
              <th className="border px-3 py-2">Unidade</th>
              <th className="border px-3 py-2">Peso (kg)</th>
              <th className="border px-3 py-2">L (cm)</th>
              <th className="border px-3 py-2">A (cm)</th>
              <th className="border px-3 py-2">P (cm)</th>
              <th className="border px-3 py-2">Vol (m³)</th>
              <th className="border px-3 py-2">Recipiente</th>
              <th className="border px-3 py-2">Preço (R$)</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((produto, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="border px-3 py-2">{produto.id}</td>
                <td className="border px-3 py-2">{produto.nome}</td>
                <td className="border px-3 py-2">{produto.categoria}</td>
                <td className="border px-3 py-2">{produto.unidade}</td>
                <td className="border px-3 py-2">{produto.peso}</td>
                <td className="border px-3 py-2">{produto.largura}</td>
                <td className="border px-3 py-2">{produto.altura}</td>
                <td className="border px-3 py-2">{produto.profundidade}</td>
                <td className="border px-3 py-2">{produto.volume}</td>
                <td className="border px-3 py-2">{produto.tipoRecipiente}</td>
                <td className="border px-3 py-2">
                  {produto.precoUnitario ? `R$ ${Number(produto.precoUnitario).toFixed(2)}` : ''}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

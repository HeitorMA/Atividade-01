import ProductForm from './components/ProductForm'
import ProductTable from './components/ProductTable'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Cadastro de Produtos</h1>
      <ProductForm />
      <ProductTable />
    </div>
  )
}

'use client'

import { useEffect, useState } from 'react'

interface Product {
  id: number
  name: string
  price: number
  description: string
  category: string
}

const CATEGORY_COLOURS: Record<string, string> = {
  Electronics: 'bg-blue-100 text-blue-700',
  Books:       'bg-green-100 text-green-700',
  Clothing:    'bg-purple-100 text-purple-700',
  Home:        'bg-yellow-100 text-yellow-700',
}

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL
    if (!backendUrl) {
      setError('NEXT_PUBLIC_BACKEND_URL is not set. Check your .env.local file.')
      setLoading(false)
      return
    }

    fetch(`${backendUrl}/api/products`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data: Product[]) => {
        setProducts(data)
        setLoading(false)
      })
      .catch((err: Error) => {
        setError(`Failed to fetch products: ${err.message}`)
        setLoading(false)
      })
  }, [])

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-gray-800">Product Catalog</h1>
        <p className="mt-2 text-gray-500">Browse our curated selection of products</p>
      </header>

      {loading && (
        <div className="flex justify-center items-center h-40">
          <p className="text-gray-400 text-lg animate-pulse">Loading products...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 text-center">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col gap-3 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-lg font-semibold text-gray-800 leading-snug">{product.name}</h2>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap ${
                    CATEGORY_COLOURS[product.category] ?? 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {product.category}
                </span>
              </div>

              <p className="text-gray-500 text-sm flex-1">{product.description}</p>

              <p className="text-2xl font-bold text-indigo-600">
                ₹{product.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </p>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}

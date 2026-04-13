import './App.css'
import { useState } from 'react'
import type { FormEvent } from 'react'

type Product = {
  id: number
  name: string
  price: number
  description: string
  imageURL: string
}


const initialProducts: Product[] = [
  { id: 1, name: 'Café Premium', price: 250.0, description: 'Café en grano 1kg', imageURL: 'https://m.media-amazon.com/images/S/aplus-media/sc/e705332e-a20d-448c-9462-ea4d6ad99046.__CR0,0,970,300_PT0_SX970_V1___.jpg' },
  { id: 2, name: 'Aceite de Oliva', price: 450.5, description: 'Botella 500ml', imageURL: 'https://almazaralaorganic.com/wp-content/uploads/2024/12/aceite-de-oliva.jpeg' },
  { id: 3, name: 'Arroz', price: 120.0, description: 'Bolsa 5kg', imageURL: 'https://static.vecteezy.com/system/resources/thumbnails/071/733/169/small/a-sack-of-rice-is-overflowing-isolated-on-white-background-showcasing-its-abundance-and-natural-texture-photo.jpeg' },
  { id: 4, name: 'Pasta', price: 80.25, description: 'Paquete 1kg', imageURL: 'https://jumbo.com.do/pub/media/catalog/product/cache/5d91a1aa0232de6a069aae492eab5701/2/1/2170521-A_1.jpg' },
  { id: 5, name: 'Aceite de Girasol', price: 650.5, description: 'Galon 3.5L', imageURL: 'https://cdn.almacen.do/2020/04/Aceite-Crisol-Mas-Puro-de-Soya-con-Canola-3.78-L-Front-1.jpg' },
  { id: 6, name: 'Azúcar', price: 55.0, description: 'Bolsa 2kg', imageURL: 'https://cimamastologia.com.ar/wp-content/uploads/2025/03/azucar.png' },
  { id: 7, name: 'Sal', price: 25.0, description: 'Paquete 1kg', imageURL: 'https://ichef.bbci.co.uk/ace/ws/640/cpsprodpb/C894/production/_115784315_gettyimages-827818618.jpg.webp' },
  { id: 8, name: 'Harina', price: 95.0, description: 'Bolsa 2kg', imageURL: 'https://cdn.almacen.do/2020/05/Harina-De-Trigo-Blanquita-Todo-Uso-2-Lbs-.jpg' },
  { id: 9, name: 'Chocolate', price: 180.75, description: 'Tableta 200g', imageURL: 'https://jumbo.com.do/pub/media/catalog/product/cache/5d91a1aa0232de6a069aae492eab5701/2/0/2011493-A_3.jpg' },
  { id: 10, name: 'Galletas', price: 110.0, description: 'Caja 300g', imageURL: 'https://i.ytimg.com/vi/cYzVUdC_2hc/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLA9fHMD21HvT4fPCno2NquQ9g4erA' },
]


function App() {
  const [products, setProducts] = useState<Product[]>(initialProducts)

  const [filter, setFilter] = useState('')

  const [name, setName] = useState('')
  const [price, setPrice] = useState(0)
  const [description, setDescription] = useState('')
  const [imageURL, setImageURL] = useState('')

  const addProduct = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!name.trim() || price <= 0) return

    const p: Product = {
      id: Date.now(),
      name: name.trim(),
      price: price,
      description: description.trim(),
      imageURL: imageURL.trim() || 'https://via.placeholder.com/300x180?text=No+Image',
    }

    setProducts((prev) => [p, ...prev])
    setName('')
    setPrice(0)
    setDescription('')
    setImageURL('')
  }

  const removeProduct = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  const filterProducts = (items: Product[], q: string) => {
    const term = q.trim().toLowerCase()
    if (!term) return items
    return items.filter((p) =>
      p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)
    )
  }

  const filteredProducts = filterProducts(products, filter)

  return (
    <div className="container">
      <h1>Product Register</h1>

      <form className="product-form" onSubmit={addProduct}>
        <div className="form-row">
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type='number'
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
          />
        </div>
Bolsa
        <div className="form-row">
          <input
            placeholder="Image URL (optional)"
            value={imageURL}
            onChange={(e) => setImageURL(e.target.value)}
          />
        </div>

        <div className="form-row">
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="form-row">
          <button type="submit">Add Product</button>
        </div>
      </form>

      <div style={{ marginBottom: '0.75rem' }}>
        <input
          placeholder="Filter products by name or description"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ width: '100%', padding: '0.5rem', boxSizing: 'border-box' }}
        />
      </div>

      <div className="cards-grid">
        {filteredProducts.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.imageURL} alt={p.name} />
            <h3>{p.name}</h3>
            <p className="price">DOP${p.price.toFixed(2)}</p>
            {p.description && <p className="desc">{p.description}</p>}
            <button className="remove" onClick={() => removeProduct(p.id)}>
              Remove
            </button>
          </div>
        ))}       
      </div>
    </div>
  )
}

export default App

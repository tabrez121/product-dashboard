import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <div className="border p-4 rounded">
      <img src={product.image} className="h-40 mx-auto" />
      <h3 className="font-bold mt-2">{product.title}</h3>
      <p>₹ {product.price}</p>
      <Link to={`/product/${product.id}`} className="text-blue-500">
        View Details
      </Link>
    </div>
  )
}

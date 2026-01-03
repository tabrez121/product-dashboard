import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addFavorite } from '../features/favorites/favoritesSlice'

export default function ProductDetail() {
  const { id } = useParams()
  const product = useSelector(state =>
    state.products.items.find(p => p.id === Number(id))
  )
  const dispatch = useDispatch()

  if (!product) return <p>Product not found</p>

  return (
    <div>
      <h2>{product.title}</h2>
      <img src={product.image} width="200" />
      <p>{product.description}</p>
      <button onClick={() => dispatch(addFavorite(product))}>
        Add to Favorites
      </button>
    </div>
  )
}

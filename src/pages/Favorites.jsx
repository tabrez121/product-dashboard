import { useDispatch, useSelector } from 'react-redux'
import { removeFavorite } from '../features/favorites/favoritesSlice'

export default function Favorites() {
  const favorites = useSelector(state => state.favorites)
  const dispatch = useDispatch()

  return (
    <div>
      <h2>Favorites</h2>
      {favorites.map(item => (
        <div key={item.id}>
          {item.title}
          <button onClick={() => dispatch(removeFavorite(item.id))}>
            Remove
          </button>
        </div>
      ))}
    </div>
  )
}

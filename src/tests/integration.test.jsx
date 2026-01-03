import productsReducer, { setSearch } from './productsSlice'

test('should update search value', () => {
  const state = productsReducer(undefined, setSearch('shirt'))
  expect(state.search).toBe('shirt')
})

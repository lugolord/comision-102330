import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import { getProducts, getFilterProducts } from '../firebase/db'
import ItemList from './ItemList'
import ItemListSkeleton from './ItemListSkeleton'

function ItemListContainer () {
  const [items, setItems] = useState([])
  const [error, setError] = useState(null)
  const { category } = useParams()
  
  useEffect(() => {
    if (category) {
      getFilterProducts(category)
        .then(prods => {
          if (!prods.length) {
            setError(true)
          } else {
            setItems(prods)
            setError(false)
          }
        })
      
      return
    }

    getProducts()
      .then(data => {
        setItems(data)
        setError(false)
      })
  }, [category])

  if (error) {
    return (
      <h2 className='text-2xl text-center mt-20'>No existe esa categoria</h2>
    )
  }

  return (
    <>
      {!items.length ? <ItemListSkeleton /> : <ItemList items={items} />}
    </>
  )
}

export default ItemListContainer

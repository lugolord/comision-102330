import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import { getProductDetail } from '../firebase/db'
import ItemDetail from './ItemDetail'
import ItemDetailSkeleton from './ItemDetailSkeleton'

function ItemDetailContainer () {
  const [item, setItem] = useState({ 
    image: 'a', 
    name: '', 
    price: 0, 
    description: ''
  })
  const [error, setError] = useState(null)
  const { id } = useParams()

  useEffect(() => {
    getProductDetail(id)
      .then(data => {
        if (data) {
          setItem(data)
          return
        }

        setError(true)
      })
  }, [id])

  if (error) {
    return (
      <h2>No existe este producto</h2>
    )
  }

  return (
    <>
      {!item?.name ? <ItemDetailSkeleton /> : <ItemDetail item={item} />}
    </>
  )
}

export default ItemDetailContainer

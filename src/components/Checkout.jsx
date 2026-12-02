import { useNavigate } from 'react-router'
import { serverTimestamp } from 'firebase/firestore'
import { useCart } from '../hooks/useCart'
import { handleAddProduct } from '../firebase/db'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import toast from 'react-hot-toast'

function Checkout () {
  const navigate = useNavigate()
  const { cart, clearCart } = useCart()
  const { user } = useContext(AuthContext)

  const handleSubmit = async (e) => {
    e.preventDefault()

    const form = e.target
    const name = form.name.value
    const email = user.email
    const phone = form.phone.value
    const address = form.address.value

    const newOrder = {
      user: { name, email, phone, address },
      items: cart,
      time: serverTimestamp()
    }

    const response = await handleAddProduct(newOrder)

    if (response.ok) {
      navigate('/')
      clearCart()
      toast.success(`Muchas gracias por tu compra. El ID de tu orden es: ${response.id}`)
    } else {
      toast.error('Hubo un error')
    }
  }

  if (!user || !cart.length) {
    return (
      <div>
        <h2>Debes estar logueado y el carrito no puede estar vacio</h2>
        <button onClick={() => navigate('/login')} className='btn btn-primary'>
          ir al login
        </button>
        <button onClick={() => navigate('/')} className='btn btn-primary'>
          ir a ver productos
        </button>
      </div>
    )
  }

  return (
    <div>
      <h2>checkout</h2>
      <form onSubmit={handleSubmit}>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">Fullname</legend>
          <input 
            defaultValue={'Pepito Perez'} 
            id='name' 
            type="text" 
            className="input" 
            placeholder="Pepito Perez" 
            required
          />
        </fieldset>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">Email</legend>
          <input 
            defaultValue={user.email} 
            id='email' 
            type="email" 
            className="input" 
            placeholder="pepito@gmail.com" 
            required
          />
        </fieldset>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">Phone number</legend>
          <input 
            defaultValue={'+5491123434545'} 
            id='phone' 
            type="text" 
            className="input" 
            placeholder="+5491123434545" 
            required
          />
        </fieldset>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">Address</legend>
          <input 
            defaultValue={'konoha 123'} 
            id='address' 
            type="text" 
            className="input" 
            placeholder="Konoha 123" 
            required
          />
        </fieldset>
        <button className='btn'>finalizar compra</button>
      </form>
    </div>
  )
}

export default Checkout

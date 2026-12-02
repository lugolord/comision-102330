import { useNavigate } from 'react-router'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { logout } from '../firebase/auth'

function UserWidget () {
  const { user } = useContext(AuthContext)
  const navigate = useNavigate()

  return (
    <div className='flex gap-2 items-center'>
      <p>Hola {user ? user.email : 'anonimo'}!</p>
      {user ? 
        <button className='btn btn-error' onClick={() => logout()}>logout</button> : 
        <button className='btn btn-success' onClick={() => navigate('/login')}>login</button>
      }
    </div>
  )
}

export default UserWidget

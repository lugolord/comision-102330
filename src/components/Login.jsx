import { useState } from 'react'
import { createUser, login } from '../firebase/auth'

function Login () {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [signupError, setSignUpError] = useState('')
  const [loginError, setLoginError] = useState('')

  const handleRegister = async (e) => {
    e.preventDefault()

    const res = await createUser(email, password)

    if (!res.email) setSignUpError(res)
  }
  const handleLogin = async (e) => {
    e.preventDefault()

    const res = await login(email, password)
    
    if (!res.ok) setLoginError(res.msg)
  }

  return (
    <div className='flex flex-col items-center md:flex-row md:justify-center mt-20 gap-10'>
      <form onSubmit={handleLogin} className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <legend className="fieldset-legend">Login</legend>

        <label className="label">Email</label>
        <input onInput={(e) => setEmail(e.target.value)} type="email" className="input" placeholder="Email" />

        <label className="label">Password</label>
        <input onInput={(e) => setPassword(e.target.value)} type="password" className="input" placeholder="Password" />

        <button className="btn btn-neutral mt-4">Login</button>
        {loginError ? <p>{loginError}</p> : ''}
      </form>

      <form onSubmit={handleRegister} className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <legend className="fieldset-legend">Sign up</legend>

        <label className="label">Email</label>
        <input onInput={(e) => setEmail(e.target.value)} type="email" className="input" placeholder="Email" />

        <label className="label">Password</label>
        <input onInput={(e) => setPassword(e.target.value)} type="password" className="input" placeholder="Password" />

        <button className="btn btn-neutral mt-4">Crear usuario</button>
        {signupError ? <p>{signupError}</p> : ''}
      </form>
    </div>
  )
}

export default Login

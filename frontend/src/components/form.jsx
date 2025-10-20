import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import { ACCESS_TOKEN, REFRESH_TOKEN } from '../constants'
import '../styles/form.css'
import LoadingIndicator from './loadingindicator'


function Form({ route, method }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const name = method === 'register' ? 'Register' : 'Login'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      // Ensure trailing slash to avoid APPEND_SLASH redirect losing POST body
      const url = route.endsWith('/') ? route : `${route}/`

      const response = await api.post(url, { username, password })
      if (method === 'login') {
        localStorage.setItem(ACCESS_TOKEN, response.data.access)
        localStorage.setItem(REFRESH_TOKEN, response.data.refresh)
        navigate('/')
      } else {
        navigate('/login')
      }
    } catch (error) {
      const msg =
        error?.response?.data?.detail ||
        error?.response?.data?.message ||
        error?.message ||
        'Request failed'
      alert(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className='form-container' aria-busy={loading}>
      <h1>{name}</h1>

      <input
        type="text"
        className='form-input'
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder='username'
      />

      <input
        type="password"
        className='form-input'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder='password'
      />
    {loading && <LoadingIndicator />}
      <button type="submit" className='form-button' disabled={loading}>
        {loading ? 'Submitting...' : name}
      </button>
    </form>
  )
}
export default Form

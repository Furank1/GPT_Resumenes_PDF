import { useState } from 'react'
import Login from './pages/Login'
import Registro from './pages/Registro'

export default function App() {
  const [pagina, setPagina] = useState('login')

  if (pagina === 'registro') {
    return <Registro onIrLogin={() => setPagina('login')} />
  }

  return <Login onIrRegistro={() => setPagina('registro')} />
}

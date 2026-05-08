import { useState } from 'react'

const BarraBusqueda = ({ onSearch }) => {
  const [texto, setTexto] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (texto.trim()) {
      onSearch(texto.trim().toLowerCase())
      setTexto('')
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Ej: Galicia, Cataluña..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <button type="submit">Buscar</button>
    </form>
  )
}

export default BarraBusqueda
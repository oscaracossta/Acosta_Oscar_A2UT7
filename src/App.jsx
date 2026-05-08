import { useState } from 'react'
import { useVoiceSearch } from './hooks/controlarVoz'
import comunidades from './data/comunidades'
import VoiceButton from './components/botonVoz'    // puedes renombrarlo a BotonVoz si quieres
import BarraBusqueda from './components/BarraBusqueda'
import CommunityImage from './components/marcoImagen' 
import './App.css'

function App() {
  const [comunidadSeleccionada, setComunidadSeleccionada] = useState(null)

  const manejarResultadoVoz = (texto) => {
    const encontrada = comunidades.find(
      (c) => c.alias.includes(texto) || c.nombre.toLowerCase() === texto
    )
    if (encontrada) {
      setComunidadSeleccionada(encontrada.nombre)
    } else {
      setComunidadSeleccionada(null)
    }
  }

  const {
    listening,
    empezarEscucha,
    pararEscucha,
    browserSupportsSpeechRecognition
  } = useVoiceSearch(manejarResultadoVoz)

  const handleManualSearch = (texto) => {
    manejarResultadoVoz(texto)
  }

  if (!browserSupportsSpeechRecognition) {
    return (
      <div className="app">
        <p>Tu navegador no soporta reconocimiento de voz. Por favor, usa Google Chrome.</p>
      </div>
    )
  }

  return (
    <div className="app">
      <h1>Comunidades Autónomas</h1>

      <div className="controles">
        <VoiceButton
          listening={listening}
          onStart={empezarEscucha}
          onStop={pararEscucha}
        />
        <BarraBusqueda onSearch={handleManualSearch} />
      </div>

      <CommunityImage comunidadSeleccionada={comunidadSeleccionada} />
    </div>
  )
}

export default App
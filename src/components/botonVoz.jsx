const BotonVoz = ({ listening, onStart, onStop }) => {
  return (
    <button
      className={`voice-button ${listening ? 'listening' : ''}`}
      onClick={listening ? onStop : onStart}
    >
      {listening ? 'Escuchando...' : 'Habla'}
    </button>
  )
}

export default BotonVoz
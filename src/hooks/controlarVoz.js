import { useEffect } from 'react'
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition'

export function useVoiceSearch(onResult) {
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition()

  useEffect(() => {
    if (!listening && transcript) {
      onResult(transcript.toLowerCase().trim())
      resetTranscript()
    }
  }, [listening, onResult, resetTranscript, transcript])

  const empezarEscucha = () => {
    SpeechRecognition.startListening({
      language: 'es-ES',
      continuous: true   
    })
  }

  const pararEscucha = () => {
    SpeechRecognition.stopListening()
  }

  return {
    listening,
    empezarEscucha,
    pararEscucha,
    browserSupportsSpeechRecognition
  }
}
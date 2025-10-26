import React, { createContext, useContext, useRef, useState, useEffect, ReactNode } from 'react'

const STREAM_URL = 'https://aaliaradio.ice.infomaniak.ch/aaliaradio-128.aac'

type RadioContextType = {
  isPlaying: boolean
  volume: number
  setVolume: (v: number) => void
  play: () => Promise<void>
  pause: () => void
  toggle: () => Promise<void>
  next: () => Promise<void>
  audioRef: React.RefObject<HTMLAudioElement>
}

const RadioContext = createContext<RadioContextType | undefined>(undefined)

export const RadioProvider = ({ children }: { children: ReactNode }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolumeState] = useState(0.7)

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)

    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
    }
  }, [])

  const play = async () => {
    if (!audioRef.current) return
    try {
      await audioRef.current.play()
    } catch (err) {
      // Browsers may block autoplay without user gesture — log for debugging
      // Consumer components can still call toggle() from user interaction.
      console.warn('Playback failed or was blocked', err)
    }
  }

  const pause = () => {
    audioRef.current?.pause()
  }

  const toggle = async () => {
    if (isPlaying) pause()
    else await play()
  }

  // jump to live/current stream by reloading the src with a cache-buster
  const next = async () => {
    if (!audioRef.current) return
    const wasPlaying = isPlaying
    const newSrc = STREAM_URL + '?_=' + Date.now()
    audioRef.current.src = newSrc
    // reload stream
    audioRef.current.load()
    if (wasPlaying) {
      await play()
    }
  }

  const value: RadioContextType = {
    isPlaying,
    volume,
    setVolume: (v: number) => {
      setVolumeState(v)
    },
    play,
    pause,
    toggle,
    next,
    audioRef,
  }

  return (
    <RadioContext.Provider value={value}>
      {/* Single shared audio element for the whole app */}
      <audio ref={audioRef} src={STREAM_URL} preload="none" />
      {children}
    </RadioContext.Provider>
  )
}

export const useRadio = () => {
  const ctx = useContext(RadioContext)
  if (!ctx) throw new Error('useRadio must be used within RadioProvider')
  return ctx
}

export default RadioContext

"use client"

import { useState, useEffect, useRef, useCallback } from "react"

interface UseTimerProps {
  expiryTimestamp: Date
  onExpire?: () => void
  autoStart?: boolean
}

interface UseTimerReturn {
  seconds: number
  minutes: number
  hours: number
  days: number
  isRunning: boolean
  start: () => void
  pause: () => void
  resume: () => void
  restart: (newExpiryTimestamp: Date, autoStart?: boolean) => void
}

export function useTimer({ expiryTimestamp, onExpire, autoStart = true }: UseTimerProps): UseTimerReturn {
  const [expiryTime, setExpiryTime] = useState(expiryTimestamp)
  const [seconds, setSeconds] = useState(0)
  const [minutes, setMinutes] = useState(0)
  const [hours, setHours] = useState(0)
  const [days, setDays] = useState(0)
  const [isRunning, setIsRunning] = useState(autoStart)

  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const calculateTimeLeft = useCallback(() => {
    const now = new Date().getTime()
    const difference = expiryTime.getTime() - now

    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24))
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((difference % (1000 * 60)) / 1000)

      return { days, hours, minutes, seconds }
    }

    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }, [expiryTime])

  const updateTimer = useCallback(() => {
    const timeLeft = calculateTimeLeft()
    setDays(timeLeft.days)
    setHours(timeLeft.hours)
    setMinutes(timeLeft.minutes)
    setSeconds(timeLeft.seconds)

    if (timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0) {
      setIsRunning(false)
      if (onExpire) {
        onExpire()
      }
    }
  }, [calculateTimeLeft, onExpire])

  const start = useCallback(() => {
    setIsRunning(true)
  }, [])

  const pause = useCallback(() => {
    setIsRunning(false)
  }, [])

  const resume = useCallback(() => {
    setIsRunning(true)
  }, [])

  const restart = useCallback((newExpiryTimestamp: Date, autoStart = true) => {
    setExpiryTime(newExpiryTimestamp)
    setIsRunning(autoStart)
  }, [])

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(updateTimer, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning, updateTimer])

  useEffect(() => {
    updateTimer()
  }, [updateTimer])

  return {
    seconds,
    minutes,
    hours,
    days,
    isRunning,
    start,
    pause,
    resume,
    restart,
  }
}

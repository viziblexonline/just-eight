import { useEffect, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'

export function PageTransition({ children }: { children: ReactNode }) {
  const location = useLocation()
  const [curtainKey, setCurtainKey] = useState(0)

  useEffect(() => {
    setCurtainKey((value) => value + 1)
  }, [location.pathname])

  return (
    <>
      <div key={curtainKey} className="route-curtain" aria-hidden="true" />
      <div key={location.pathname} className="page-enter">
        {children}
      </div>
    </>
  )
}

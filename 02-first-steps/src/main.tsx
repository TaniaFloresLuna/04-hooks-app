import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { FirstStepApp } from './fisrstStepApp'
import { MyAwesomeApp } from './myAwesomeApp'

createRoot(document.getElementById('root')!).render(
  // Sí quisieramos usar JSX, podríamos hacerlo aquí solo usando un elemento, sin embargo requeriría usar elementos anidados.
  <StrictMode>
    <FirstStepApp />
    {/* <MyAwesomeApp /> */}
  </StrictMode>,
)

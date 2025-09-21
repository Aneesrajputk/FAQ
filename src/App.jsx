import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FAQcomp from './FAQcomp'
import FAQitem from './FAQitem'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Frequently asked question</h1>
     <FAQcomp/>
    </>
  )
}

export default App

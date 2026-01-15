import { useState } from 'react'
import EmailLogin from './components/EmailLogin'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <EmailLogin/>
    </>
  )
}

export default App

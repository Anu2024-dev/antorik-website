import React from 'react'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import AppRouter from './routes/AppRouter'
const App = () => {
  return (
    <div>
      <Navbar />
      <AppRouter />
    </div>
  )
}

export default App

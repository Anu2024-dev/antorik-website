import React from 'react'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import AppRouter from './routes/AppRouter'
const App = () => {
  return (
    <div>
      <Navbar />
      <div style={{ paddingTop: '80px' }}>
        <AppRouter />
      </div>
    </div>
  )
}

export default App

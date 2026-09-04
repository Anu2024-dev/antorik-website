import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Music from '../pages/Music'
import Books from '../pages/Books'
import Artist from '../pages/Artist'

const AppRouter = () => {
    return (
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/music' element={<Music />} />
            <Route path='/books' element={<Books />} />
            <Route path='/artist' element={<Artist />} />
        </Routes>
    )
}

export default AppRouter

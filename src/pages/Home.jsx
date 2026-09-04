import React from 'react'
import Navbar from '../components/Navbar.jsx'
import homeImage from "../assets/images/home1.png";
const Home = () => {
    return (
        <div className="w-screen h-screen overflow-hidden">
            <img className="w-full h-full object-cover" src={homeImage} />
        </div>
    )
}

export default Home

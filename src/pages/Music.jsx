import React from 'react'
import MusicCard from '../components/MusicCard'
import TereLiyePrabhu from "../assets/images/Tere-Liye-Prabhu-Hindi-2024-20240505101155-500x500.jpg";

const Music = () => {
    return (
        <div>
            <MusicCard 
                image={TereLiyePrabhu}
                title="Tere liye prabhu"
            />
        </div>
    )
}

export default Music

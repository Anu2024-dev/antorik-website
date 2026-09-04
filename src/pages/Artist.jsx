import React from 'react'
import ArtistCard from '../components/artistCard'
import artists from '../assets/data/artists'
const Artist = () => {
    return (
        <div className="w-full h-screen bg-zinc-300 flex gap-4 items-center justify-center">
            {artists.map((item, index) => (
                <ArtistCard values={item} key={index} />
            ))}
        </div>
    )
}

export default Artist

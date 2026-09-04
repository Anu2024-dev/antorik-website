import React from 'react'

const ArtistCard = ({ values }) => {
    const { image, name } = values
    return (
        <div className=' w-52 bg-white rounded-md overflow-hidden'>
            <div className='w-full h-40 bg-sky-200'>
                <img className="w-full h-full object-cover object-[center_top]" src={image} alt="" />
            </div>
            <div className='w-full p-3'>
                <h3 className='text-xl font-semibold'>{name}</h3>
                <button className='mt-4 px-3 py-1 text-xs text-white bg-blue-500 font-semibold rounded-md'>Explore Legecy</button>
            </div>
        </div>
    )
}

export default ArtistCard

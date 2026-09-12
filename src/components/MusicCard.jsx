import React from 'react'


const MusicCard = ({image, title}) => {
  return (
    <div className='w-[280px] m-4 bg-white rounded-2xl overflow-hidden shadow-md'>
      <div className='relative group'>
        <img src={image} className='p-3 w-full rounded-xl' alt="" />
        {/* 3 dots */}
      <button className="absolute top-2 right-2 w-9 h-9 rounded-full bg-transparent flex flex-col items-center justify-center text-black-500 text-l gap-0.5 font-bold leading-[5px]">
        <span>•</span>
        <span>•</span>
        <span>•</span>
      </button>

      {/* Play button */}
      <button className="absolute bottom-3 right-3 w-11 h-11 bg-gray-500 text-white rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        ▶
      </button>
      </div>
      <div className='p-4'>
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        <p className="text-sm text-gray-500">Tere liye prabhu</p>
        <p className="text-sm text-gray-600 mt-2">Sourish Bhattacharjee</p>
        <p className="text-xs text-gray-400 mt-1">Devotional Song 6:34</p>
      </div>
    </div>
  )
}

export default MusicCard

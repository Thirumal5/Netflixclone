import React from 'react'

export default function MovieCard({like,Setlike,poster,title,rating}) {
  return (
    <div   className='w-[200px] h-[300px] bg-gray-200  shadow-md rounded-lg text-center m-3 relative '>
        <p className='absolute right-0 cursor-pointer' onClick={Setlike}>{like?"❤️":"🤍"}</p>
        <img src={poster}   alt="" className='w-full h-[250px] object-cover'/>
        <h1 className='text-blue text-lg font-semibold'>{title}</h1>
        <p className='text-black'>⭐{rating}</p>


    </div>
  )
}

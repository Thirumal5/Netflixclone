import React from 'react'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import banner from '../../assets/hero_banner.jpg'
import hero_title from '../../assets/Netflix/hero_title.png'
import play from '../../assets/Netflix/play_icon.png'
import more from '../../assets/Netflix/info_icon.png'
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'
export default function Home() {
  return (
    <div className='Home overflow-x-hidden scrollbar-hide space-x-4'>
      
      <div className='hero  '>
        <img src={banner} alt="" className=' banner-img  '/>
        
          <div className='z-10 absolute top-0 left-0 w-full'>
            <Navbar/>
          </div>
         <div className="absolute bottom-72 left-10 z-10 text-white max-w-xl">
        <img src={hero_title} alt="Hero Title" className="w-[30%] mb-4" />
        <p className="text-base md:text-xl leading-relaxed">
          Discovering his ties to a secret ancient order, a young man living in
          modern Istanbul embarks on a quest to save the city from an immortal
          enemy.
        </p>
        <div className='flex relative mt-4 '>
          <button className='text-black bg-white  p-4 m-2 flex gap-2 items-center justify-center cursor-pointer text-black font-semibold w-[100px] h-[40px] shadow-md rounded-md hover:bg-gray-200 transition' ><img src={play} alt="" className='w-[24px] h-[24px] ' />Play</button>
          <button className='text-white   bg-gray-500 font-semibold w-[120px] h-[40px] rounded-md cursor-pointer hover:bg-gray-500 transition p-4 m-2 shadow-md flex items-center justify-center'><img src={more} alt="" className='w-[24px] h-[24px]'/>More info</button>
        </div>
        </div>

        </div>
        <div className='relative bottom-85'>
           <TitleCards title={"Popular on Netflix"} category={"now_playing"}/>
        </div>
        <div className='more-cards relative bottom-90'>
          <TitleCards title={"Blockbuster Movies"} category={"top_rated"} />
          <TitleCards  title={"only on Netflix"} category={"popular"} />
          <TitleCards  title={"Upcoming"}  category={"upcoming"} />
          <TitleCards title={"Top pics for You"} category={"now_playing"}  />
          <div>
          <Footer/>
        </div>
        </div>
        
       </div>
  )
}

import React from 'react'
import facebook from '../../assets/Netflix/facebook_icon.png'
import instagram from '../../assets/Netflix/instagram_icon.png'
import twitter from '../../assets/Netflix/twitter_icon.png'
import Youtube from '../../assets/Netflix/youtube_icon.png'
import './Footer.css'
export default function Footer() {
  return (
    <div className='align-center relative left-80 '>
       <div className='icons flex gap-10 mb-10'>
            <img src={facebook} alt=""   className='w-10 h-10'  />
            <img src={instagram} alt=""  className='w-10 h-10' />
            <img src={twitter} alt=""    className='w-10 h-10' />
            <img src={Youtube} alt=""    className='w-10 h-10' />
       </div>
       <div className='flex gap-20 footer'>
        <div className='flex  flex-col gap-4  '>
          <h4>Audio Description</h4>
          <h4>Investor Relations</h4>
          <h4>Legal Notices</h4>
           
           <h4 className='mt-4'>© 1997-2023 Netflix,Inc.</h4>
        </div>
        <div className='flex  flex-col gap-4 ' >
          <h4>Help center</h4>
          <h4>Jobs</h4>
          <h4>Cookie Preferences</h4>

        </div>
        <div className='flex  flex-col gap-4 '>
          <h4>Gift Cards</h4>
          <h4>Terms of Use</h4>
          <h4>Corporate information</h4>
        </div>
        <div className='flex  flex-col gap-4 '>
          <h4>Media Center</h4>
          <h4>Privacy</h4>
          <h4>Contact Us</h4>
          </div>
       </div>
    </div>
  )
}

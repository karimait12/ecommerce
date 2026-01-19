 import React from 'react'
        import Link from "next/link";
        import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
        
        import { faGithub, faInstagram, faFacebook, faLinkedin, faYoutube } from '@fortawesome/free-brands-svg-icons'
        function Footer() {
        
        
          return (
            <div className='fixed bg-[#6B7165] md:flex items-stretch relative overflow-hidden px-4 pt-5 pb-5'>
                        <img src="/images/plant_svg.svg" className='opacity-10 absolute w-52 right-0' alt="" />
        
                <div className='px-10 flex-1 flex flex-col items-start justify-start'>
                    <img className='w-40 -ml-7' src="/logo.svg" alt="" />
                     </div>
                <div className='flex flex-col gap-2 border-l border-[#ffffff5e] px-10 flex-1 justify-center'>
                    <h2 className='opacity-50 font-bold text-lg'>Links :</h2>
                    <a target="_blank" rel="noreferrer" className='hover:underline' href="https://github.com/karimait12"> My Github</a>
                    <a target="_blank" rel="noreferrer" className='hover:underline' href="#">My portfolio</a>
                    <Link className='hover:underline' href="https://proj-3d17.vercel.app/">See the plants</Link>
                    <a target="_blank" rel="noreferrer" className='hover:underline' href="https://discord.gg/5khxvWFx">My Discord</a>
                </div>
                <div className='flex flex-col px-10 border-l border-[#ffffff5e] justify-around flex-1 items-center'>
                    <div className='flex gap-3'>
                    <a target="_blank" rel="noreferrer" className='cursor-pointer' href="https://github.com/karimait12"><FontAwesomeIcon icon={faGithub} className="opacity-60 hover:opacity-100" style={{ fontSize: 25, color: "white" }} /></a>
                       <a target="_blank" rel="noreferrer" href=""> <FontAwesomeIcon icon={faInstagram} className="opacity-60 hover:opacity-100" style={{ fontSize: 25, color: "white" }} /></a>
                       <a target="_blank" rel="noreferrer" href=""> <FontAwesomeIcon icon={faFacebook} className="opacity-60 hover:opacity-100" style={{ fontSize: 25, color: "white" }} /></a>
                       <a target="_blank" rel="noreferrer" href="https://www.linkedin.com/karimaityahia"><FontAwesomeIcon icon={faLinkedin} className="opacity-60 hover:opacity-100" style={{ fontSize: 25, color: "white" }} /></a>
                       <a target="_blank" rel="noreferrer" href="https://www.youtube.com/@zero_u-z8b"> <FontAwesomeIcon icon={faYoutube} className="opacity-60 hover:opacity-100" style={{ fontSize: 25, color: "white" }} /></a>
        
                    </div>
                    <div className='flex gap-5'>
                        <p className='hover:underline cursor-pointer'>Terms of Service</p>
                        <p className='hover:underline cursor-pointer'>Privacy Policy</p>
                        <p className='opacity-50'>© Springler, Inc.</p>
                    </div>
        
                </div>
        
            </div>
          )
        }
        
        export default Footer
 
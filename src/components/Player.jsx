import React from 'react'
import player from '../images/basket-player.png'
import { motion } from "motion/react";


const Player = () => {
  return (
    <div className='grid grid-cols-12 container my-14 items-center'>
<motion.img
repea
  src={player}
  alt=""
  className="md:col-span-7 col-span-12 hidden md:block"
  // style={{ transformOrigin: "top center" }}
  // initial={{opacity:0}}
  animate={{
    // opacity:1,
    rotate: [-6, -4, 3, 4, -6],
       y: [0, -20, 0],
    // scaleX: [1, 1, 1],
    // scaleY: [0.9, 1, 0.9],
  }}
  
  transition={{
    duration: 0.8,
        repeat: Infinity,
    ease: "easeInOut",
  }}
/><motion.div
  initial={{ opacity: 0, y: -100 }}
  whileInView={{ opacity: 1, y: 0 }}
  // viewport={{ amount: 0.8 }}
  transition={{
    type: "spring",
    stiffness: 120,
    damping: 10,
    mass: 0.8,
  }}className='bg-[#272626] px-4 md:px-10 py-8 rounded-md md:col-span-5 col-span-12 h-fit flex flex-col justify-center shadow-lg shadow-black dark:shadow-white/40'>
<h2 className='mx-auto font-semibold text-2xl text-white'>Contactanos</h2>
<div className='grid grid-cols-12 gap-3'>
  <input type='text' placeholder='Name' className='input md:col-span-6 col-span-12' />
    <input type='text' placeholder='Last name' className='input md:col-span-6 col-span-12' />
</div>
    <input type='text' placeholder='Email' className='input md:col-span-6 col-span-12' />
    <input type='text' placeholder='Telephone' className='input md:col-span-6 col-span-12' />
    <input type='textarea' placeholder='Message' className='h-40 md:h-50 input md:col-span-6 col-span-12' />
<button className='bg-[#FE7C45] px-10 py-1 rounded-md text-white w-fit mx-auto mt-6' >To send</button>
</motion.div>
    </div>
  )
}

export default Player
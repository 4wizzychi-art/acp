import React from 'react'
import ball from '../images/ball-img.png'
import icon from '../images/Whatsapp-Icon.png'
import { easeInOut, motion } from 'motion/react'

const Ball = () => {
  return (
    <div className=' pt-14 md:pt-20  grid grid-cols-12 justify-center items-center container dark:text-white text-black'>
<motion.img
  src={ball}
  alt=""
  className="md:col-span-6 col-span-12 md:w-fit w-30 mx-auto"
  animate={{
    y: [0, -90, 0],
    scaleX: [1, 1, 1],
    scaleY: [0.9, 1, 0.9],
  }}
  transition={{
    duration: 0.9,
    repeat: Infinity,
    ease: "easeInOut",
  }}
/>
<motion.div
initial={{ opacity: 0 , x : 20 }}
animate={{ opacity: 1 , x : 0 }}
transition={ {duration: 0.5} }
className='md:col-span-6 col-span-12 text-end justify-end'>
  <h2 className='font-bold text-md md:text-4xl '>Asoc. Civil de Preparadores Físicos de Basquetbol Argentino</h2>
  <p className='mt-7 text-[10px] md:text-[16px]'>Buscamos promover el desarrollo profesional y la excelencia en la preparación física de nuestros atletas. Trabajamos para potenciar el rendimiento de los jugadores y contribuir al crecimiento de nuestro deporte nacional. ¡Unite y juntos llevemos el básquet argentino a otro nivel!</p>
<div className="flex justify-end mt-8">
  <img className="md:w-7 w-7" src={icon} alt="" />
</div>
</motion.div>
    </div>
  )
}

export default Ball
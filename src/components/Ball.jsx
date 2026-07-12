import React from 'react'
import ball from '../images/ball-img.png'
import icon from '../images/Whatsapp-Icon.png'

const Ball = () => {
  return (
    <div className=' pt-14 md:pt-20  grid grid-cols-12 justify-center items-center container dark:text-white text-black'>
<img className='md:col-span-6 col-span-12 md:w-fit w-30 mx-auto' src={ball} alt="" />
<div className='md:col-span-6 col-span-12 text-end items-end'>
  <h2 className='font-bold text-md md:text-4xl '>Asoc. Civil de Preparadores Físicos de Basquetbol Argentino</h2>
  <p className='mt-7 text-[10px] md:text-[16px]'>Buscamos promover el desarrollo profesional y la excelencia en la preparación física de nuestros atletas. Trabajamos para potenciar el rendimiento de los jugadores y contribuir al crecimiento de nuestro deporte nacional. ¡Unite y juntos llevemos el básquet argentino a otro nivel!</p>
  <img className='mt-8 items-end flex text-end md:w-fit w-7' src={icon} alt="" />
</div>
    </div>
  )
}

export default Ball
import React from 'react'
import player from '../images/basket-player.png'

const Player = () => {
  return (
    <div className='grid grid-cols-12 container my-14 items-center'>
<img className='md:col-span-7 col-span-12 hidden md:block' src={player} alt="" />
<div className='bg-[#272626] px-4 md:px-10 py-8 rounded-md md:col-span-5 col-span-12 h-fit flex flex-col justify-center shadow-lg shadow-black dark:shadow-white/40'>
<h2 className='mx-auto font-semibold text-2xl text-white'>Contactanos</h2>
<div className='grid grid-cols-12 gap-3'>
  <input type='text' placeholder='Nombre' className='input md:col-span-6 col-span-12' />
    <input type='text' placeholder='Apellido' className='input md:col-span-6 col-span-12' />
</div>
    <input type='text' placeholder='Email' className='input md:col-span-6 col-span-12' />
    <input type='text' placeholder='Telefono' className='input md:col-span-6 col-span-12' />
    <input type='textarea' placeholder='Mensaje' className='h-40 md:h-50 input md:col-span-6 col-span-12' />
<button className='bg-[#FE7C45] px-10 py-1 rounded-md text-white w-fit mx-auto mt-6' >Enviar</button>
</div>
    </div>
  )
}

export default Player
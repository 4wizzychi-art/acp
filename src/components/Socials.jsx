import React from 'react'
import icon1 from '../images/facebook-icon.png'
import icon2 from '../images/ig-icon.png'
import icon3 from '../images/linkdlin-icon.png'


const Socials = () => {
  return (
    <div className='container mx-auto'>
      <div className='border border-1 rounded-lg dark:border-white border-black' />
      <div className='grid grid-cols-12 mt-4 flex justify-between'> 
<div className='col-span-7 flex flex-col items-center'>
  <p className='md:text-2xl text-[9px] dark:text-white text-black' >Seguinos en nuestras redes sociales</p>
  <div className='flex gap-4 justify-between'>
    <img className='w-6 h-6 md:w-9 md:h-10' src={icon1} alt="" />
        <img className='w-6 h-6 md:w-9 md:h-10' src={icon2} alt="" />
    <img className='w-6 h-6 md:w-9 md:h-10' src={icon3} alt="" />
  </div>
</div>
<div className='col-span-5 flex flex-col gap-0 justify-center bg-black text-white dark:text-black w-fit px-4  dark:bg-white items-center'>
  <p className='md:text-md text-[10px]'>Desarrollado por :</p>
  <p className='md:text-2xl text-[12px] font-semibold'>CODEBUILDERS.</p>
</div>
      </div>
    </div>
  )
}

export default Socials
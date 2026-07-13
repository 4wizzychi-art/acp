import React from 'react'
import { BiLocationPlus } from 'react-icons/bi'
import { BsTelephone } from 'react-icons/bs'
import { MdEmail } from 'react-icons/md'
import { motion } from 'motion/react'

const Info = () => {
  return (
    <div className=' mt-20 grid grid-cols-12 container items-center justify-between gap-3 mx-auto'>
<motion.div
initial={{ opacity: 0 , scale: 0.8}}
whileInView={{ opacity: 1 , scale: 1 }}
  viewport={{ amount: 0.8 }}

className='col-span-12 md:col-span-6 flex-col gap-3 flex items-center'>
  <p className='dark:text-white text-black text-2xl font-semibold'>Seminarios</p>
  <p className='dark:text-white text-black text-md'>Enterate acerca de nuestros seminarios</p>
  <button className='bg-[#FE7C45] px-10 py-1 rounded-md text-white' >Ver más</button>
</motion.div>

<motion.div
  initial={{ opacity: 0, y: -100 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ amount: 0.8 }}
  transition={{
    type: "spring",
    stiffness: 120,
    damping: 10,
    mass: 0.8,
  }}
className='bg-[#FE7C45] md:px-20 px-5 py-3 rounded-md flex flex-col gap-3 justify-end shadow-lg shadow-black dark:shadow-white/40 col-span-12 md:col-span-6 items-center md:w-fit w-full text-white font-semibold'  >
<h2>Info</h2>
<div className='flex flex-col gap-3'>
<div className='flex gap-2 items-center'>
  <BsTelephone className='text-2xl' />
  <div>
    <p>Telefono</p>
    <p className='mt-4'>+54 9 113345679</p>
  </div>
</div>
<div className='flex gap-2 items-center'>
  <MdEmail className='text-2xl'  />
  <div>
    <p>E-mail:</p>
    <p className='mt-4'>ACPFBA@gmail.com</p>
  </div>
</div>
<div className='flex gap-2 items-center'>
  <BiLocationPlus className='text-2xl'  />
  <div>
    <p>Dirección</p>
    <p className='mt-4'>Calle cualquiera 1234</p>
  </div>
</div>
</div>
</motion.div>

    </div>
  )
}

export default Info
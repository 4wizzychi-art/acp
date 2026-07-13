import React from "react";
import logo from "../images/img-logo.png";
import { motion } from "motion/react";

const Options = () => {
  const options = [
    {
      id: 1,
      title: "Socio Nuevo",
      price: "$8.000",
    },
    {
      id: 2,
      title: "Socio Pleno",
      price: "$8.000",
    },
    {
      id: 3,
      title: "Renovación",
      price: "$6.500",
    },
  ];

  return (
    <div className="mt-6 container flex justify-center flex-col mx-auto">
      <p className="text-center text-2xl dark:text-white text-black font-bold mb-6">
        Asóciate
      </p>

     <div className="grid grid-cols-12 md:gap-6 gap-1">
  {options.map((option, index) => (
    <motion.div
      key={option.id}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.5,
        delay: index * 0.2,
        ease: "easeOut",
      }}
 
      whileTap={{ scale: 0.97 }}
      className="col-span-4 dark:bg-white bg-[#57ffe355]/30 px-2 md:px-3 md:py-5 py-1 flex flex-col gap-4 rounded-md dark:shadow shadow-cyan-200"
    >
      <motion.img
        src={logo}
        alt={option.title}
        initial={{ rotate: -10, opacity: 0 }}
        whileInView={{ rotate: 0, opacity: 1 }}
        transition={{
          delay: index * 0.2 + 0.2,
          duration: 0.4,
        }}
      />

      <div className="text-center items-start flex flex-col justify-start">
        <p className="text-[10px] md:text-[20px]">
          {option.title}
        </p>

        <p className="font-semibold text-[10px] md:text-[18px]">
          {option.price}
        </p>

        <motion.button
          whileHover={{
            scale: 1.05,
            backgroundColor: "#fb923c",
          }}
          whileTap={{ scale: 0.95 }}
          className="w-full mt-2 md:mt-3 text-[8px] md:text-[14px] px-2 py-1 md:px-5 md:py-2 rounded-sm bg-orange-300 text-white"
        >
          Comprar ahora
        </motion.button>
      </div>
    </motion.div>
  ))}
</div>
    </div>
  );
};

export default Options;
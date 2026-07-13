import React from "react";
import Navbar from "./components/Navbar";
import Ball from "./components/Ball";
import Options from "./components/Options";
import Info from "./components/Info";
import Player from "./components/Player";
import Socials from "./components/Socials";
import { motion } from "motion/react";


const Page = () => {
  return (
<div className="dark:bg-[#121212] bg-white py-6 w-full min-h-screen">
  <motion.div 
    initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      >
    <Navbar />
  </motion.div>
   <Ball />
  <Options />
  <Info />
  <Player />
  <Socials />
  {/* <LogIn /> */}
</div>
  );
};

export default Page;

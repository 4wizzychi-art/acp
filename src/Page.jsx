import React from "react";
import Navbar from "./components/Navbar";
import Ball from "./components/Ball";
import Options from "./components/Options";
import Info from "./components/Info";
import Player from "./components/Player";
import Socials from "./components/Socials";


const Page = () => {
  return (
<div className="dark:bg-[#121212] bg-white py-6 w-full min-h-screen">
  <Navbar />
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

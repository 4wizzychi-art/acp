import React from 'react'
import { useState } from "react";
import player from '../images/box.png'
import { useNavigate } from "react-router-dom";
import icon1 from '../images/facebook-icon.png';
import icon2 from '../images/iphone.png';
import icon3 from '../images/google.png';
import icon4 from '../images/x.png';
import { motion } from "motion/react"

const LogIn = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
    terms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const isFormComplete =
    form.email.trim() !== "" &&
    form.password.trim() !== "";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isFormComplete) return;
      navigate("/page");

    alert("Logged in!");
    
  };

  return (
    <div className="min-h-screen bg-[#181818] flex items-center justify-center">
      <motion.div 
      initial={{ opacity: 0, scale: 0.99 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{duration: 0.4, ease: 'easeInOut'}}
      
      className="grid grid-cols-12  bg-[#242424] rounded-lg overflow-hidden shadow-xl">

     
        <div className="md:col-span-6 col-span-12 p-10 text-white">
          <h1 className="text-3xl font-bold text-center mb-8">
            Log in
          </h1>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
          >
            <div>
              <label className="text-sm">
                Email address or user name
              </label>

              <input
                type="text"
                name="email"
                 autoComplete="off"
                value={form.email}
                onChange={handleChange}
                className="w-full mt-1 px-3 py-2 rounded-md bg-transparent border border-gray-500 outline-none focus:border-orange-400"
              />
            </div>

            <div>
              <label className="text-sm">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="w-full mt-1 px-3 py-2 rounded-md bg-transparent border border-gray-500 outline-none focus:border-orange-400"
              />
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={handleChange}
              />
              Remember me
            </label>

            <label className="flex items-start gap-2 text-sm">
              <input
                type="checkbox"
                name="terms"
                checked={form.terms}
                onChange={handleChange}
                className="mt-1"
              />

              <span>
                By continuing, you agree to the Terms of
                Use and Privacy Policy
              </span>
            </label>

            <button
              type="submit"
              disabled={!isFormComplete}
              className={`mt-2 py-2 rounded-md font-semibold transition ${
                isFormComplete
                  ? "bg-orange-500 hover:bg-orange-600"
                  : "bg-gray-600 cursor-not-allowed opacity-60"
              }`}
            >
              Log in
            </button>

            <button
              type="button"
              className="text-sm hover:underline"
            >
              Forget your password
            </button>
          </form>

          <div className="flex items-center gap-3 my-8">
            <div className="flex-1 h-px bg-gray-500"></div>
            <p className="text-sm">Or continue with</p>
            <div className="flex-1 h-px bg-gray-500"></div>
          </div>

          <div className="flex justify-center gap-8 text-2xl">
            <img className='box' src={icon1} alt="" />
            <img className='box'  src={icon2} alt="" />
            <img className='box' src={icon3} alt="" />
            <img className='box' src={icon4} alt="" />
          </div>
        </div>

        {/* Right Side */}
   <img className='md:col-span-6 col-span-12 hidden md:block w-124 h-150' src={player} alt="" />
      </motion.div>
    </div>
  );
};


export default LogIn
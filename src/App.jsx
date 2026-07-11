import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Page from './page'
import Navbar from './components/Navbar'

const App = () => {
  return (
   <BrowserRouter>
   {/* <Navbar /> */}
   <Routes>
<Route path='/' element={<Page />} />
   </Routes>
   </BrowserRouter>
  )
}

export default App
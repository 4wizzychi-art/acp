import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Page from './Page'
import LogIn from './components/LogIn'

const App = () => {
  return (
   <BrowserRouter>
   {/* <Navbar /> */}
   <Routes>
<Route path='/page' element={<Page />} />
<Route path='/' element={<LogIn />} />
   </Routes>
   </BrowserRouter>
  )
}

export default App
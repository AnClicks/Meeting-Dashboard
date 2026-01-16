import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes , Route} from 'react-router-dom'
import { HomePage } from './Pages/home/HomePage'
import {Login} from './Pages/login/Login'
import { Dashboard } from './Pages/dashboard/Dashboard'

function App() {

  // const [darkMode,setDarkMode] = useState(true);
  return (
    <BrowserRouter>
    <Routes>
       <Route path="/" element={<HomePage />} /> 
       <Route path='/login' element={<Login />} />
       <Route path='/dashboard' element={<Dashboard/>} />
    </Routes>
    </BrowserRouter>
  )
}

export default App

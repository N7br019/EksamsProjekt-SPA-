import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route } from 'react-router-dom';
import Dash from './Components/Dash';
import LogIn from './Components/LogIn';
import VejrSide from './Pages/VejrSide';
import Header from './Components/Header';
import SportSide from './Pages/SportSide';
import PodcastSIde from './Pages/PodcastSIde';
import Footer from './Components/Footer';
import NyhedsSide from './Pages/NyhedsSide';
import LandingPage from './Pages/LandingPage';
import SubPage from './Pages/SubPage';
import Read from './Components/Read';
import Update from './Components/Update';
import Create from './Components/Create';

function App() {
  return (
    <>
      <Header></Header>
      <Routes>
        <Route path="/" element={<LandingPage/>} />
        <Route path='/nyheder' element={<NyhedsSide/>}/>
        <Route path='/login' element={<LogIn/>}></Route>
        <Route path="/admin" element={<Dash />} />
        <Route path="/vejrside" element={<VejrSide/>}></Route>
        <Route path="/podcastside" element={<PodcastSIde/>}></Route>
        <Route path="/sportside" element={<SportSide/>}></Route>
        <Route path='/article/slug/:slug' element={<SubPage/>}></Route>
        <Route path='/admin/read/:id' element={<Read/>}></Route>
         <Route path='/admin/update/:id' element={<Update/>}></Route>
         <Route path='/admin/create' element={<Create/>}></Route>
        
      </Routes>


      <Footer></Footer>
      
     
    </>
  )
}

export default App

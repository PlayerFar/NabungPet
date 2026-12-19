import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Footnav from "./footnav"
import Mission from './mission'
import HomePage from './home'
import './App.css'

function App() {

  return (
    <>
      <BrowserRouter>

        <Footnav />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/mission" element={<Mission />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

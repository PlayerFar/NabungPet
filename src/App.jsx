import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Footnav from "./components/footnav"
import Mission from './pages/mission'
import HomePage from './pages/home'
import Question from './pages/question'
import './App.css'

function App() {

  return (
    <>
      <BrowserRouter>

        <Footnav />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/questions" element={<Question />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

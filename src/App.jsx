import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Footnav from "./components/footnav"
import Mission from './pages/mission'
import HomePage from './pages/home'
import Question from './pages/question'
import Account from './pages/account'
import Rewards from './pages/rewards'
import Streak from './components/streak'
import Auth from './pages/auth'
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
          <Route path="/rewards" element={<Rewards />} />
          <Route path="/account" element={<Account />} />
          <Route path="/test" element={<Streak />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

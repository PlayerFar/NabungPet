import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import Footnav from "./components/footnav"
import Mission from './pages/mission'
import HomePage from './pages/home'
import Question from './pages/question'
import Account from './pages/account'
import Rewards from './pages/rewards'
import Streak from './components/streak'
import Auth from './pages/auth'
import Welcome from './pages/welcome'
import History from './pages/history'
import Savings from './pages/savings'
import Graph from './pages/settings/graph'
import './App.css'

function AppContents() {

  const location = useLocation();

  const hidFootNav = ["/auth","/questions","/test","/welcome"]
  const footNavHidden = hidFootNav.includes(location.pathname);

  return (
    <>

        {!footNavHidden && <Footnav />}

      <div key={location.pathname} className='page-enter'>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/questions" element={<Question />} />
          <Route path="/rewards" element={<Rewards />} />
          <Route path="/account" element={<Account />} />
          <Route path="/account/graph" element={<Graph />} />
          <Route path="/test" element={<Streak />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/savings" element={<Savings />} />
          <Route path="/savings/history" element={<History />} />
        </Routes>
      </div>
    </>
  )
}

function App() {
  return (
    <>
        <BrowserRouter>
          <AppContents />
        </BrowserRouter>
    </>
  )
}

export default App

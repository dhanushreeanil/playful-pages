import { Routes, Route } from 'react-router-dom'
import './index.css'

import Navbar from "./Pages/navbar/Navbar"
import Home from "./Pages/Home"
import Register from "./Pages/Register"
import Login from "./Pages/Login"
import Account from "./Pages/Account"
import Impact from "./Pages/impact/Impact"
import Subscription from './Pages/Subscription'
import StoryList from "./Pages/storyCards/StoryList"
import StoryCard from './Pages/storyCards/StoryCard'
import Favorites from './Pages/Favorites'
import FAQ from './Pages/FAQ'
import LandingPage from './Pages/LandingPage'

function App() {
  return (
    <div className="w-full min-h-screen flex flex-col m-4">
      <Navbar />
      {/* <LandingPage /> */}
      <Routes>
          <Route path='/' element={ <Home /> } />
          <Route path='/register' element={ <Register /> } />
          <Route path='/login' element={ <Login /> } />
          <Route path='/account' element={ <Account /> } />
          <Route path='/stories' element={ <StoryList /> } />
          <Route path='/stories/:id' element={ <StoryCard /> } />
          <Route path='/impact' element={ <Impact /> } />
          <Route path='/subscription' element={ <Subscription /> } />
          <Route path='/favorites' element={ <Favorites /> } />
          <Route path='/faq' element={ <FAQ /> } />
        </Routes>
    </div>
  )
}

export default App
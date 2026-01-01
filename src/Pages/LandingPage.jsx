import FAQ from "./FAQ"
import Home from "./Home"
import Impact from "./impact/Impact"
import Navbar from "./navbar/Navbar"
import StoryList from "./storyCards/StoryList"

const LandingPage = () => {
  return (
    <div>
      <Home />
      <Impact />
      <StoryList />
      <FAQ />
    </div>
  )
}

export default LandingPage
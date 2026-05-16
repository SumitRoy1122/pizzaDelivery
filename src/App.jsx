import Header from './Components/Header'
import Slider from './Components/Slider'
import Video from './Components/Video'
import Services from './Components/Services'
import Reviews from './Components/Reviews'

export default function App() {
  return (
    <div className="App">
      <Header />  
      <Slider />
      <Video />
      <Services />  
      <Reviews />
    </div>
  )
}
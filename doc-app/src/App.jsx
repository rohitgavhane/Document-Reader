
import './App.css'
import { Background } from './components/Background'
import { Foreground } from './components/foreground'


function App() {

  return (
    <>
    <div className=' relative w-full h-screen bg-zinc-800 '>
      <Background></Background>
      <Foreground></Foreground>
    </div>
    </>
  )
}

export default App

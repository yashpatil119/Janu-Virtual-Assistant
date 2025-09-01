import React from "react";
import "./App.css"
import va from "./assets/ai.png"
import { CiMicrophoneOn } from "react-icons/ci"



const App = () => {
  return (
    <div className="main">
        <img src={va} alt="img" id="shifra" />
        <span>I'm Janu,Your Adavnced Virtual Assistant</span>
        <button>Click Here <CiMicrophoneOn/></button>
    </div>
  )
}

export default App;
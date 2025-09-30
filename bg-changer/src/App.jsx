import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // State for background color
  const [bgColor, setBgColor] = useState("white");

  // Function to change background color
  const changeColor = (color) => {
    setBgColor(color); 
    document.body.style.backgroundColor = color;
  };

  return (
    <>
      {/* bg changer */}
      <h1
        className="p-5 text-center rounded"
        style={{ backgroundColor: bgColor, color: "black" }}
      >
        Change your desired background color
      </h1>

      <div className="button-container mt-5">
        <button onClick={() => changeColor("red")} className="btn btn-secondary ms-3">Red</button>
        <button onClick={() => changeColor("green")} className="btn btn-secondary ms-3">Green</button>
        <button onClick={() => changeColor("blue")} className="btn btn-secondary ms-3">Blue</button>
        <button onClick={() => changeColor("yellow")} className="btn btn-secondary ms-3">Yellow</button>
        <button onClick={() => changeColor("maroon")} className="btn btn-secondary ms-3">Maroon</button>
        <button onClick={() => changeColor("magenta")} className="btn btn-secondary ms-3">Magenta</button>
        <button onClick={() => changeColor("gray")} className="btn btn-secondary ms-3">Gray</button>
        <button onClick={() => changeColor("brown")} className="btn btn-secondary ms-3">Brown</button>
      </div>
    </>
  )
}

export default App

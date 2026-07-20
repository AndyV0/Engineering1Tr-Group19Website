import { useState } from 'react'
import { usePhysics } from './physicsImplement.jsx'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  // --- Calculator Variables ---
  const [number1, setNumber1] = useState(NaN)
  const [number2, setNumber2] = useState(NaN)
  const [operator, setOperator] = useState("")
  const [result, setResult] = useState(NaN)

  // --- Physics Functions ---
  const { sceneRef, spawnBall } = usePhysics();

  // --- Calculator Functions ---
  let firstNumb = (number) => {
    if (isNaN(number1)){
      setNumber1(number)
    }
    else if (isNaN(number2)){
      setNumber2(number)
    }
    else{
      setNumber1(number)
      setNumber2(NaN)
    }
  }

  let operate = (operator) => {
    if (!isNaN(number1) && !isNaN(number2) && operator == "+"){
      setResult(number1 + number2)
    }
    else if (!isNaN(number1) && !isNaN(number2) && operator == "x"){
      setResult(number1 * number2)
    }
  }

  // --- Main thing ---
  return (
    <>
      {/* Invisible Canvas Overlay*/}
        <div 
          ref={sceneRef} 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            pointerEvents: 'none', 
            zIndex: 9999
          }}
        />

      <section id="center">
        <div className="hero">
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => {
            setCount((count) => count + 1);
            spawnBall();
          }}
        >
          Count is {count}
        </button>
      </section>
      <div className="ticks"></div>
      <div className="ticks"></div>
      <section id="spacer"></section>

      {/* Calculator Section */}
    <section id="calc">
    <h1>Calculator</h1>
    </section>
    <div 
      className="calc-display" 
      style={{ fontSize: "2rem", minHeight: "3rem", backgroundColor: "#eee", padding: "10px", marginBottom: "10px" }}
    >
        {!isNaN(number1) ? number1 : ""} 
        {" " + operator + " "} 
        {!isNaN(number2) ? number2 : ""}
        {!isNaN(result) ? " = " + result : ""}
      </div>

    <div className = "numbersButt"> 
      <button onClick={() => firstNumb(7)}>7</button>
      <button onClick={() => firstNumb(8)}>8</button>
      <button onClick={() => firstNumb(9)}>9</button>
      
      <button onClick={() => firstNumb(4)}>4</button>
      <button onClick={() => firstNumb(5)}>5</button>
      <button onClick={() => firstNumb(6)}>6</button>
      
      <button onClick={() => firstNumb(1)}>1</button>
      <button onClick={() => firstNumb(2)}>2</button>
      <button onClick={() => firstNumb(3)}>3</button>
      </div>
    
    <button onClick={()=> {operate(operator)}}>=</button>

    <div className = "operatorbuttons">
    <button onClick={() => setOperator("+")}>+</button>
    <button onClick={() => setOperator("x")}>x</button>
    <button onClick={() => setOperator("/")}>/</button>
    </div>

    </>
  )
}

export default App

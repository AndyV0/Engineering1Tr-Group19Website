import { useState } from 'react'
import { usePhysics } from './physicsImplement.jsx'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import cbumImg from './assets/cbum.webp'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [showCbum, setShowCbum] = useState(false)
  // --- Calculator Variables ---
  const [number1, setNumber1] = useState(NaN)
  const [number2, setNumber2] = useState(NaN)
  const [operator, setOperator] = useState("")
  const [result, setResult] = useState(NaN)

  // --- Physics Functions ---
  const { sceneRef, spawnBall, clearBalls } = usePhysics();
  const randomColor = "#000000".replace(/0/g,function(){return (~~(Math.random()*16)).toString(16);});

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
    let calcResult = 0 // Store result in this var for ball spawning
    if (!isNaN(number1) && !isNaN(number2) && operator == "+"){
      calcResult = number1 + number2
      setResult(number1 + number2)
    }
    else if (!isNaN(number1) && !isNaN(number2) && operator == "x"){
      calcResult = number1 * number2
      setResult(number1 * number2)
    }
    else if (!isNaN(number1) && !isNaN(number2) && operator == "/"){
      calcResult = Math.round(number1 / number2 * 1000) / 1000 // Round for division
      setResult(calcResult) // I realized i could just put this in here
    }

    // Spawns balls equal to the result of the calculation
    calcResult = Math.max(0, Math.floor(calcResult)); // Gets the floor or 0
    if (calcResult > 0){
      for (let i = 0; i < calcResult; i++){
        spawnBall(randomColor)
      }
    }
  }

  // --- Main thing ---
  return (
    <div style={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {showCbum && (
        <div
          className="cbum-background"
          style={{ backgroundImage: `url(${cbumImg})` }}
          aria-hidden="true"
        />
      )}

      <button
        type="button"
        className="cbum-button"
        onClick={() => setShowCbum((isVisible) => !isVisible)}
      >
        cbum
      </button>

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
      <button
        type="button"
        className="counter no-cbum-cover"
        style={{ 
          padding: "8px 12px", 
          fontSize: "16px", 
          position: 'relative', 
          zIndex: 10000 
        }}
        onClick={() => {
          setCount((count) => count + 1);
          spawnBall();
        }}
      >
        Count is {count}
      </button>

      <button
        type="button"
        className="counter no-cbum-cover"
        style={{ padding: "8px 12px", fontSize: "16px", position: 'relative', zIndex: 10000 }}
        onClick={clearBalls}
      >
        Clear Balls
      </button>

      <section id="spacer"></section>

      {/* Calculator Section */}
      <div 
        className="calculator-wrapper no-cbum-cover" 
        style={{ 
          width: '320px', 
          margin: '40px auto 0 auto', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          justifyContent: 'center' 
        }}
      >
        <section id="calc">
          <h1>Calculator</h1>
        </section>
        <div 
          className="calc-display" 
          style={{ 
            fontSize: "3rem", 
            minHeight: "3rem", 
            backgroundColor: "#eee", 
            color: "#111",
            padding: "10px", 
            width: "280px", 
            textAlign: "center",
            marginBottom: "10px" 
          }}
        >
          {!isNaN(number1) ? number1 : ""} 
          {" " + operator + " "} 
          {!isNaN(number2) ? number2 : ""}
          {!isNaN(result) ? " = " + result : ""}
        </div>

        <div 
          className="numbersButt"
          style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(3, 1fr)", 
            gap: "8px",
            width: "280px"
          }}
        > 
          <button style={{ fontSize: "2rem", padding: "20px" }} onClick={() => firstNumb(7)}>7</button>
          <button style={{ fontSize: "2rem", padding: "20px" }} onClick={() => firstNumb(8)}>8</button>
          <button style={{ fontSize: "2rem", padding: "20px" }} onClick={() => firstNumb(9)}>9</button>
          
          <button style={{ fontSize: "2rem", padding: "20px" }} onClick={() => firstNumb(4)}>4</button>
          <button style={{ fontSize: "2rem", padding: "20px" }} onClick={() => firstNumb(5)}>5</button>
          <button style={{ fontSize: "2rem", padding: "20px" }} onClick={() => firstNumb(6)}>6</button>
          
          <button style={{ fontSize: "2rem", padding: "20px" }} onClick={() => firstNumb(1)}>1</button>
          <button style={{ fontSize: "2rem", padding: "20px" }} onClick={() => firstNumb(2)}>2</button>
          <button style={{ fontSize: "2rem", padding: "20px" }} onClick={() => firstNumb(3)}>3</button>
        </div>

        <div 
          className="operatorbuttons"
          style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(3, 1fr)", 
            gap: "8px",
            width: "280px",
            marginTop: "8px"
          }}
        >
          <button style={{ fontSize: "2rem", padding: "20px" }} onClick={() => setOperator("+")}>+</button>
          <button style={{ fontSize: "2rem", padding: "20px" }} onClick={() => setOperator("x")}>×</button>
          <button style={{ fontSize: "2rem", padding: "20px" }} onClick={() => setOperator("/")}>÷</button>
        </div>

        <button 
          style={{ fontSize: "2rem", padding: "20px", width: "280px", marginTop: "8px" }} 
          onClick={() => { operate(operator) }}
        >
          =
        </button>
      </div>
    </div>
  )
}

export default App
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
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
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

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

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

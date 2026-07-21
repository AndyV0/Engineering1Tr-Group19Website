import { useEffect, useRef } from 'react';
import Matter from 'matter-js';

export function usePhysics() {
    // Generate the scene and phsics engine
  const sceneRef = useRef(null);
  const engineRef = useRef(null);

  // Function to spawn a ball (default is red)
  const spawnBall = (color = '#ff0000') => { // color can be adjusted
    if (!engineRef.current) return; 
    
    // Spawns just above the screen, drops down
    const newBall = Matter.Bodies.circle(window.innerWidth / 2, -100, 30, {
      restitution: 1.2, // Bounce Level
      render: { fillStyle: color }
    });
    
    Matter.Composite.add(engineRef.current.world, newBall);
  };

  const clearBalls = () => {
    if (!engineRef.current) return;

    // Keep the static boundary walls in the physics world.
    Matter.Composite.clear(engineRef.current.world, true);
  };

  // Standard useEffect code
  useEffect(() => {
    const Engine = Matter.Engine,
          Render = Matter.Render,
          Runner = Matter.Runner,
          Bodies = Matter.Bodies,
          Composite = Matter.Composite;

    const engine = Engine.create();
    engineRef.current = engine;
    
    // Transparent physics collision obj
    const render = Render.create({
      element: sceneRef.current,
      engine: engine,
      options: {
        width: window.innerWidth,
        height: window.innerHeight,
        wireframes: false,
        background: 'transparent'
      }
    });

    // Create the invisible boundaries just outside the visible screen area
    const floor = Bodies.rectangle(window.innerWidth / 2, window.innerHeight + 25, window.innerWidth, 50, { isStatic: true, render: { visible: false } });
    const leftWall = Bodies.rectangle(-25, window.innerHeight / 2, 50, window.innerHeight, { isStatic: true, render: { visible: false } });
    const rightWall = Bodies.rectangle(window.innerWidth + 25, window.innerHeight / 2, 50, window.innerHeight, { isStatic: true, render: { visible: false } });
    
    // Add walls and floor to the simulation
    Composite.add(engine.world, [floor, leftWall, rightWall]);

    Render.run(render);
    const runner = Runner.create();
    Runner.run(runner, engine);

    return () => {
      Render.stop(render);
      Runner.stop(runner);
      Composite.clear(engine.world);
      Engine.clear(engine);
      if (render.canvas) render.canvas.remove();
    };
  }, []);

  return { sceneRef, spawnBall, clearBalls };
}
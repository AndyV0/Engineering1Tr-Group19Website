import { useEffect, useRef } from 'react';
import Matter from 'matter-js';

export function usePhysics() {
  const sceneRef = useRef(null);
  const engineRef = useRef(null);

  const spawnBall = (color = '#ff0000') => {
    if (!engineRef.current) return;

    const newBall = Matter.Bodies.circle(window.innerWidth / 2, -100, 30, {
      restitution: 1.2,
      render: { fillStyle: color }
    });

    Matter.Composite.add(engineRef.current.world, newBall);
  };

  const clearBalls = () => {
    if (!engineRef.current) return;

    Matter.Composite.clear(engineRef.current.world, true);
  };

  useEffect(() => {
    const engine = Matter.Engine.create();
    engineRef.current = engine;

    const render = Matter.Render.create({
      element: sceneRef.current,
      engine,
      options: {
        width: window.innerWidth,
        height: window.innerHeight,
        wireframes: false,
        background: 'transparent'
      }
    });

    const floor = Matter.Bodies.rectangle(
      window.innerWidth / 2,
      window.innerHeight + 25,
      window.innerWidth,
      50,
      { isStatic: true, render: { visible: false } }
    );
    const leftWall = Matter.Bodies.rectangle(
      -25,
      window.innerHeight / 2,
      50,
      window.innerHeight,
      { isStatic: true, render: { visible: false } }
    );
    const rightWall = Matter.Bodies.rectangle(
      window.innerWidth + 25,
      window.innerHeight / 2,
      50,
      window.innerHeight,
      { isStatic: true, render: { visible: false } }
    );
    const puck = Matter.Bodies.circle(
      window.innerWidth / 2,
      window.innerHeight / 2,
      42,
      {
        isStatic: true,
        restitution: 1,
        friction: 0,
        render: {
          fillStyle: '#e63946',
          strokeStyle: '#7f1d1d',
          lineWidth: 4
        }
      }
    );

    const handleMouseMove = (event) => {
      Matter.Body.setPosition(puck, {
        x: event.clientX,
        y: event.clientY
      });
    };

    Matter.Composite.add(engine.world, [floor, leftWall, rightWall, puck]);
    window.addEventListener('mousemove', handleMouseMove);

    Matter.Render.run(render);
    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);

    return () => {
      Matter.Render.stop(render);
      Matter.Runner.stop(runner);
      window.removeEventListener('mousemove', handleMouseMove);
      Matter.Composite.clear(engine.world);
      Matter.Engine.clear(engine);
      if (render.canvas) render.canvas.remove();
    };
  }, []);

  return { sceneRef, spawnBall, clearBalls };
}

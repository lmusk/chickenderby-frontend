/* eslint-disable no-param-reassign */
import React, {
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from 'react';

interface ConfettiProps {
  runConfetti: Date | null;
}

export function Confetti({ runConfetti }: ConfettiProps) {
  const confettiCount = 300;
  const gravity = 0.5;
  const terminalVelocity = 5;
  const drag = 0.075;
  const canvasRef = useRef<HTMLCanvasElement>();

  const randomRange = (min: number, max: number) => Math.random() * (max - min) + min;

  const confetti = useMemo(() => {
    if (!runConfetti) {
      return [];
    }

    const colors = [
      { front: 'red', back: 'darkred' },
      { front: 'green', back: 'darkgreen' },
      { front: 'blue', back: 'darkblue' },
      { front: 'yellow', back: 'darkyellow' },
      { front: 'orange', back: 'darkorange' },
      { front: 'pink', back: 'darkpink' },
      { front: 'purple', back: 'darkpurple' },
      { front: 'turquoise', back: 'darkturquoise' },
    ];

    const confettiArray = [];
    for (let i = 0; i < confettiCount; i += 1) {
      confettiArray.push({
        color: colors[Math.floor(randomRange(0, colors.length))],
        dimensions: {
          x: randomRange(10, 20),
          y: randomRange(10, 30),
        },
        position: {
          x: randomRange(0, canvasRef.current.width),
          y: canvasRef.current.height - 1,
        },
        rotation: randomRange(0, 2 * Math.PI),
        scale: {
          x: canvasRef.current.width <= 767 ? 0.5 : 1,
          y: canvasRef.current.width <= 767 ? 0.5 : 1,
        },
        velocity: {
          x: randomRange(-25, 25),
          y: randomRange(0, -50),
        },
      });
    }

    return confettiArray;
  }, [canvasRef, runConfetti]);

  const renderConfetti = useCallback(() => {
    if (!runConfetti) {
      return;
    }

    const ctx = canvasRef.current.getContext('2d');

    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

    confetti.forEach((confetto, index) => {
      const width = confetto.dimensions.x * confetto.scale.x;
      const height = confetto.dimensions.y * confetto.scale.y;

      // Move canvas to position and rotate
      ctx.translate(confetto.position.x, confetto.position.y);
      ctx.rotate(confetto.rotation);

      // Apply forces to velocity
      confetto.velocity.x -= confetto.velocity.x * drag;
      confetto.velocity.y = Math.min(confetto.velocity.y + gravity, terminalVelocity);
      confetto.velocity.x += Math.random() > 0.5 ? Math.random() : -Math.random();

      // Set position
      confetto.position.x += confetto.velocity.x;
      confetto.position.y += confetto.velocity.y;

      // Delete confetti when out of frame
      if (confetto.position.y >= canvasRef.current.height) confetti.splice(index, 1);

      // Loop confetto x position
      if (confetto.position.x > canvasRef.current.width) confetto.position.x = 0;
      if (confetto.position.x < 0) confetto.position.x = canvasRef.current.width;

      // Spin confetto by scaling y
      confetto.scale.y = Math.cos(confetto.position.y * 0.1);
      ctx.fillStyle = confetto.scale.y > 0 ? confetto.color.front : confetto.color.back;

      // Draw confetto
      ctx.fillRect(-width / 2, -height / 2, width, height);

      // Reset transform matrix
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    });

    if (confetti.length <= 10) {
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      canvasRef.current.style.zIndex = '-1';

      return;
    }

    window.requestAnimationFrame(renderConfetti);
  }, [canvasRef, confetti, runConfetti]);

  useEffect(() => {
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
    };
  });

  const onResize = () => {
    canvasRef.current.width = window.innerWidth;
    canvasRef.current.height = window.innerHeight;
  };

  useEffect(() => {
    if (runConfetti) {
      canvasRef.current.style.zIndex = '3';
      renderConfetti();
    } else {
      canvasRef.current.style.zIndex = '-1';
      onResize();
    }
  }, [runConfetti, renderConfetti]);

  return (
    <canvas
      ref={canvasRef}
      className="confetti"
    />
  );
}

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import * as THREE from 'three';

const ASCII_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789(){}[]<>;:,._-+=!@#$%^&*|\\/\"'`~?";
const generateCode = (width, height) => {
  let text = "";
  for (let i = 0; i < width * height; i++) {
    text += ASCII_CHARS[Math.floor(Math.random() * ASCII_CHARS.length)];
  }
  let out = "";
  for (let i = 0; i < height; i++) {
    out += text.substring(i * width, (i + 1) * width) + "\n";
  }
  return out;
};

export const ScannerCardStream = ({
  cardsData = [],
  initialSpeed = 50,
  direction = -1,
  repeat = 6,
  cardGap = 60,
  friction = 0.95,
  scanEffect = 'scramble',
}) => {
  const [speed, setSpeed] = useState(initialSpeed);
  const [isPaused, setIsPaused] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  
  const cards = useMemo(() => {
    const totalCards = cardsData.length * repeat;
    return Array.from({ length: totalCards }, (_, i) => ({
      id: i,
      node: cardsData[i % cardsData.length],
      ascii: generateCode(Math.floor(540 / 6.5), Math.floor(350 / 13)),
    }))
  }, [cardsData, repeat]);

  const cardLineRef = useRef(null);
  const particleCanvasRef = useRef(null);
  const scannerCanvasRef = useRef(null);
  const originalAscii = useRef(new Map());

  const unitWidth = 540 + cardGap;
  const cycleWidth = Math.max(cardsData.length, 1) * unitWidth;

  const cardStreamState = useRef({
    position: -cycleWidth, velocity: initialSpeed, direction: direction, isDragging: false,
    lastMouseX: 0, lastTime: performance.now(), cardLineWidth: unitWidth * cards.length,
    friction: friction, minVelocity: 30,
  });

  const scannerState = useRef({ isScanning: false });
  
  useEffect(() => {
    const cardLine = cardLineRef.current;
    const particleCanvas = particleCanvasRef.current;
    const scannerCanvas = scannerCanvasRef.current;
    const container = particleCanvas.parentElement;

    if (!cardLine || !particleCanvas || !scannerCanvas || !container) return;
    
    const width = container.clientWidth;
    const height = container.clientHeight;

    cards.forEach(card => originalAscii.current.set(card.id, card.ascii));
    let animationFrameId;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-width / 2, width / 2, height / 2, -height / 2, 1, 1000);
    camera.position.z = 100;
    const renderer = new THREE.WebGLRenderer({ canvas: particleCanvas, alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    
    const particleCount = 400;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount);
    const alphas = new Float32Array(particleCount);
    const texCanvas = document.createElement("canvas");
    texCanvas.width = 100; texCanvas.height = 100;
    const texCtx = texCanvas.getContext("2d");
    const half = 50;
    const gradient = texCtx.createRadialGradient(half, half, 0, half, half, half);
    gradient.addColorStop(0.025, "#fff");
    gradient.addColorStop(0.1, `hsl(217, 61%, 33%)`);
    gradient.addColorStop(0.25, `hsl(217, 64%, 6%)`);
    gradient.addColorStop(1, "transparent");
    texCtx.fillStyle = gradient;
    texCtx.arc(half, half, half, 0, Math.PI * 2);
    texCtx.fill();
    const texture = new THREE.CanvasTexture(texCanvas);
    
    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * width * 2;
        positions[i * 3 + 1] = (Math.random() - 0.5) * height;
        velocities[i] = Math.random() * 60 + 30;
        alphas[i] = (Math.random() * 8 + 2) / 10;
    }
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("alpha", new THREE.BufferAttribute(alphas, 1));
    const material = new THREE.ShaderMaterial({
      uniforms: { pointTexture: { value: texture } },
      vertexShader: `attribute float alpha; varying float vAlpha; void main() { vAlpha = alpha; vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); gl_PointSize = 15.0; gl_Position = projectionMatrix * mvPosition; }`,
      fragmentShader: `uniform sampler2D pointTexture; varying float vAlpha; void main() { gl_FragColor = vec4(1.0, 1.0, 1.0, vAlpha) * texture2D(pointTexture, gl_PointCoord); }`,
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, vertexColors: false,
    });
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    
    const ctx = scannerCanvas.getContext('2d');
    scannerCanvas.width = width;
    scannerCanvas.height = height;
    let scannerParticles = [];
    const baseMaxParticles = 800;
    let currentMaxParticles = baseMaxParticles;
    const scanTargetMaxParticles = 2500;
    
    const createScannerParticle = () => ({
      x: width * 0.3 + (Math.random() - 0.5) * 3, 
      y: Math.random() * height, 
      vx: Math.random() * 0.8 + 0.2, 
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 0.6 + 0.4, 
      alpha: Math.random() * 0.4 + 0.6, 
      life: 1.0, 
      decay: Math.random() * 0.02 + 0.005,
    });
    for (let i = 0; i < baseMaxParticles; i++) scannerParticles.push(createScannerParticle());
    
    const runScrambleEffect = (element, cardId) => {
        if (element.dataset.scrambling === 'true') return;
        element.dataset.scrambling = 'true';
        const originalText = originalAscii.current.get(cardId) || '';
        let scrambleCount = 0;
        const maxScrambles = 10;
        const interval = setInterval(() => {
            element.textContent = generateCode(Math.floor(540 / 6.5), Math.floor(350 / 13));
            scrambleCount++;
            if (scrambleCount >= maxScrambles) {
                clearInterval(interval);
                element.textContent = originalText;
                delete element.dataset.scrambling;
            }
        }, 30);
    };

    const updateCardEffects = () => {
      const scannerX = width * 0.3;
      const scannerWidth = 8;
      const scannerLeft = scannerX - scannerWidth / 2;
      const scannerRight = scannerX + scannerWidth / 2;
      let anyCardIsScanning = false;
      
      const containerRect = container.getBoundingClientRect();
      const containerLeft = containerRect.left;

      cardLine.querySelectorAll(".card-wrapper").forEach((wrapper, index) => {
        const rect = wrapper.getBoundingClientRect();
        const relativeLeft = rect.left - containerLeft;
        const relativeRight = rect.right - containerLeft;

        const normalCard = wrapper.querySelector(".card-normal");
        const asciiCard = wrapper.querySelector(".card-ascii");
        const asciiContent = asciiCard.querySelector('pre');
        
        if (relativeLeft < scannerRight && relativeRight > scannerLeft) {
          anyCardIsScanning = true;
          if (scanEffect === 'scramble' && wrapper.dataset.scanned !== 'true') {
              runScrambleEffect(asciiContent, index);
          }
          wrapper.dataset.scanned = 'true';
          const intersectLeft = Math.max(scannerLeft - relativeLeft, 0);
          const intersectRight = Math.min(scannerRight - relativeLeft, rect.width);
          normalCard.style.setProperty("--clip-right", `${(intersectLeft / rect.width) * 100}%`);
          asciiCard.style.setProperty("--clip-left", `${(intersectRight / rect.width) * 100}%`);
        } else {
          delete wrapper.dataset.scanned;
          if (relativeRight < scannerLeft) {
            normalCard.style.setProperty("--clip-right", "100%");
            asciiCard.style.setProperty("--clip-left", "100%");
          } else {
            normalCard.style.setProperty("--clip-right", "0%");
            asciiCard.style.setProperty("--clip-left", "0%");
          }
        }
      });
      setIsScanning(anyCardIsScanning);
      scannerState.current.isScanning = anyCardIsScanning;
    };
    
    const handleMouseDown = (e) => { cardStreamState.current.isDragging = true; cardStreamState.current.lastMouseX = e.clientX || (e.touches && e.touches[0].clientX); };
    const handleMouseMove = (e) => { 
        if (!cardStreamState.current.isDragging) return;
        const currentX = e.clientX || (e.touches && e.touches[0].clientX);
        const deltaX = currentX - cardStreamState.current.lastMouseX;
        cardStreamState.current.position += deltaX;
        cardStreamState.current.lastMouseX = currentX;
    };
    const handleMouseUp = () => { cardStreamState.current.isDragging = false; };
    const handleWheel = (e) => { 
        cardStreamState.current.position -= e.deltaY * 0.5;
        e.preventDefault();
    };
    
    cardLine.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    cardLine.addEventListener("touchstart", handleMouseDown, { passive: true });
    window.addEventListener("touchmove", handleMouseMove, { passive: true });
    window.addEventListener("touchend", handleMouseUp);
    cardLine.addEventListener("wheel", handleWheel, { passive: false });

    const getCycleWidth = () => {
      const firstCard = cardLine.querySelector('.card-wrapper');
      const cardW = firstCard ? firstCard.offsetWidth : 540;
      return Math.max(cardsData.length, 1) * (cardW + cardGap);
    };

    const animate = (currentTime) => {
      const rawDelta = (currentTime - cardStreamState.current.lastTime) / 1000;
      const deltaTime = Math.min(Math.max(rawDelta, 0), 0.05);
      cardStreamState.current.lastTime = currentTime;
      if (!isPaused && !cardStreamState.current.isDragging) {
        if (cardStreamState.current.velocity > cardStreamState.current.minVelocity) {
            cardStreamState.current.velocity *= cardStreamState.current.friction;
        }
        cardStreamState.current.position += cardStreamState.current.velocity * cardStreamState.current.direction * deltaTime;
      }
      
      // Seamless train loop: wrap position within [-activeCycleWidth, 0)
      const activeCycleWidth = getCycleWidth();
      while (cardStreamState.current.position >= 0) {
        cardStreamState.current.position -= activeCycleWidth;
      }
      while (cardStreamState.current.position < -activeCycleWidth) {
        cardStreamState.current.position += activeCycleWidth;
      }
      
      cardLine.style.transform = `translateX(${cardStreamState.current.position}px)`;
      updateCardEffects();
      
      const time = currentTime * 0.001;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] += velocities[i] * 0.016;
        if (positions[i * 3] > width / 2 + 100) positions[i * 3] = -width / 2 - 100;
        positions[i * 3 + 1] += Math.sin(time + i * 0.1) * 0.5;
        alphas[i] = Math.max(0.1, Math.min(1, alphas[i] + (Math.random() - 0.5) * 0.05));
      }
      geometry.attributes.position.needsUpdate = true;
      geometry.attributes.alpha.needsUpdate = true;
      renderer.render(scene, camera);
      
      ctx.clearRect(0, 0, width, height);
      const targetCount = scannerState.current.isScanning ? scanTargetMaxParticles : baseMaxParticles;
      currentMaxParticles += (targetCount - currentMaxParticles) * 0.05;
      while (scannerParticles.length < currentMaxParticles) scannerParticles.push(createScannerParticle());
      while (scannerParticles.length > currentMaxParticles) scannerParticles.pop();
      scannerParticles.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.life -= p.decay;
        if (p.life <= 0 || p.x > width) Object.assign(p, createScannerParticle());
        ctx.globalAlpha = p.alpha * p.life; ctx.fillStyle = "white";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); ctx.fill();
      });
      
      animationFrameId = requestAnimationFrame(animate);
    };
    animationFrameId = requestAnimationFrame(animate);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
      cardLine.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      cardLine.removeEventListener("touchstart", handleMouseDown);
      window.removeEventListener("touchmove", handleMouseMove);
      window.removeEventListener("touchend", handleMouseUp);
      cardLine.removeEventListener("wheel", handleWheel);
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, [isPaused, cards, cardGap, cycleWidth, friction, scanEffect]);

  return (
    <div className="relative w-full h-[430px] flex items-center justify-center overflow-hidden">
      <style>{`
        @keyframes glitch { 0%, 16%, 50%, 100% { opacity: 1; } 15%, 99% { opacity: 0.9; } 49% { opacity: 0.8; } }
        .animate-glitch { animation: glitch 0.1s infinite linear alternate-reverse; }
        
        @keyframes scanPulse {
          0% { opacity: 0.75; transform: scaleY(1) translateX(-50%); }
          100% { opacity: 1; transform: scaleY(1.03) translateX(-50%); }
        }
        .animate-scan-pulse {
          animation: scanPulse 1.5s infinite alternate ease-in-out;
        }
      `}</style>
      
      <canvas ref={particleCanvasRef} className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-full z-0 pointer-events-none" />
      <canvas ref={scannerCanvasRef} className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-full z-10 pointer-events-none" />
      
      <div
        className={`
          scanner-line absolute top-1/2 left-[30%] h-[390px] w-0.5 -translate-y-1/2 
          bg-gradient-to-b from-transparent via-violet-500 to-transparent rounded-full
          transition-opacity duration-300 z-20 pointer-events-none animate-scan-pulse
          ${isScanning ? 'opacity-100' : 'opacity-0'}
        `}
        style={{
          boxShadow: `
            0 0 10px #a78bfa, 0 0 20px #a78bfa, 
            0 0 30px #8b5cf6, 0 0 50px #6366f1`
        }}
      />

      <div className="absolute w-full h-[360px] flex items-center z-10 overflow-visible">
        <div ref={cardLineRef} className="flex items-center whitespace-normal cursor-grab select-none will-change-transform" style={{ gap: `${cardGap}px` }}>
          {cards.map((card, i) => (
            <div key={`${card.id}-${i}`} className="card-wrapper relative w-[86vw] max-w-[540px] md:w-[540px] h-[330px] md:h-[350px] shrink-0 hover:scale-[1.02] transition-transform duration-300">
              <div className="card-normal card group absolute top-0 left-0 w-full h-full rounded-[15px] overflow-hidden bg-[#0F0F0F]/92 backdrop-blur-md shadow-[0_15px_40px_rgba(0,0,0,0.6)] border border-white/15 z-[2] [clip-path:inset(0_0_0_var(--clip-right,0%))] flex flex-col justify-between p-5 md:p-7 hover:bg-[#141414]/95 hover:border-[#D4FF00]/30 transition-colors duration-300">
                {card.node}
              </div>
              <div className="card-ascii card absolute top-0 left-0 w-full h-full rounded-[15px] overflow-hidden bg-charcoal-900/90 backdrop-blur-xl border border-violet-500/30 z-[1] [clip-path:inset(0_calc(100%-var(--clip-left,0%))_0_0)]">
                <pre className="ascii-content absolute top-0 left-0 w-full h-full text-[rgba(220,210,255,0.6)] font-mono text-[11px] leading-[13px] overflow-hidden whitespace-pre m-0 p-4 text-left align-top box-border [mask-image:linear-gradient(to_right,rgba(0,0,0,1)_0%,rgba(0,0,0,0.8)_30%,rgba(0,0,0,0.6)_50%,rgba(0,0,0,0.4)_80%,rgba(0,0,0,0.2)_100%)] animate-glitch pointer-events-none">
                  {card.ascii}
                </pre>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

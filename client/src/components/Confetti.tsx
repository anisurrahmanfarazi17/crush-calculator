import { useEffect, useRef } from 'react';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  rotation: number;
  rotationSpeed: number;
}

interface ConfettiProps {
  trigger: boolean;
}

export function Confetti({ trigger }: ConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const piecesRef = useRef<ConfettiPiece[]>([]);
  const animationIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!trigger || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Arcade colors for confetti
    const colors = ['#FF006E', '#00F5FF', '#B537F2', '#39FF14', '#FFD700', '#FF00FF', '#00FFFF'];

    // Create confetti pieces
    const pieces: ConfettiPiece[] = [];
    const pieceCount = 80;

    for (let i = 0; i < pieceCount; i++) {
      pieces.push({
        id: i,
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 15,
        vy: (Math.random() - 0.5) * 15 - 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 6 + 3,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.3,
      });
    }

    piecesRef.current = pieces;

    // Animation loop
    let frame = 0;
    const maxFrames = 120; // 2 seconds at 60fps

    const animate = () => {
      frame++;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw pieces
      piecesRef.current.forEach((piece) => {
        // Physics
        piece.vy += 0.3; // Gravity
        piece.vx *= 0.98; // Air resistance
        piece.x += piece.vx;
        piece.y += piece.vy;
        piece.rotation += piece.rotationSpeed;

        // Fade out
        const progress = frame / maxFrames;
        const opacity = Math.max(0, 1 - progress);

        // Draw confetti
        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.translate(piece.x, piece.y);
        ctx.rotate(piece.rotation);
        ctx.fillStyle = piece.color;
        ctx.shadowColor = piece.color;
        ctx.shadowBlur = 10;
        ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size);
        ctx.restore();
      });

      if (frame < maxFrames) {
        animationIdRef.current = requestAnimationFrame(animate);
      } else {
        // Clean up
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, [trigger]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      style={{ background: 'transparent' }}
    />
  );
}

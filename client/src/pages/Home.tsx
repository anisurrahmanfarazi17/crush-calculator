import { useState, useRef, useEffect } from 'react';
import { Heart, Zap } from 'lucide-react';
import { Confetti } from '@/components/Confetti';

/**
 * DESIGN PHILOSOPHY: Playful Retro Arcade
 * - Vibrant neon colors (hot pink #FF006E, electric cyan #00F5FF)
 * - Dynamic animations with glowing effects
 * - Sound effects synchronized with result reveal
 * - Asymmetric layout with staggered positioning
 * - Arcade-inspired typography and interactions
 */

// Age-specific messages with personality
const getAgeSpecificMessage = (age: number, crushCount: number): string => {
  if (crushCount === 0) {
    if (age < 13) return "You're still young! Love will find you soon! 💫";
    if (age < 18) return "Focus on yourself first! The crushes will come! 🌟";
    if (age < 25) return "Don't worry! Your vibe attracts your tribe! ✨";
    if (age < 35) return "Quality over quantity! Your person is out there! 💕";
    if (age < 50) return "You're a mystery! That's attractive! 🔮";
    return "You're a rare gem! They'll find you! 💎";
  }

  if (crushCount === 1) {
    if (age < 13) return "Someone thinks you're cool! 😊";
    if (age < 18) return "One special person has their eye on you! 👀";
    if (age < 25) return "Someone's crushing hard! 🔥";
    if (age < 35) return "Quality crush alert! 💕";
    if (age < 50) return "One admirer who really gets you! 🎯";
    return "One true admirer! That's golden! ✨";
  }

  if (crushCount <= 3) {
    if (age < 13) return "You're popular at school! 🎉";
    if (age < 18) return "Multiple admirers! You're a catch! 🌟";
    if (age < 25) return "A small but mighty fan club! 💋";
    if (age < 35) return "You've got admirers! Play it cool! 😎";
    if (age < 50) return "A select group of admirers! 🎭";
    return "A distinguished following! 👑";
  }

  if (crushCount <= 8) {
    if (age < 13) return "You're the star of your class! ⭐";
    if (age < 18) return "You're definitely popular! 🎪";
    if (age < 25) return "You're turning heads everywhere! 🔥";
    if (age < 35) return "You've got serious charisma! 💫";
    if (age < 50) return "You're a certified heartthrob! 🎸";
    return "You're absolutely magnetic! 🧲";
  }

  if (crushCount <= 15) {
    if (age < 13) return "You're THE popular kid! 👑";
    if (age < 18) return "You're basically a celebrity! 🌟";
    if (age < 25) return "You're absolutely GLOWING! 💥";
    if (age < 35) return "You're an absolute legend! 🚀";
    if (age < 50) return "You're a living legend! 🏆";
    return "You're a timeless icon! 👸";
  }

  if (crushCount <= 25) {
    if (age < 13) return "You broke the scale! 🎊";
    if (age < 18) return "You're basically royalty! 👑";
    if (age < 25) return "You're a SUPERSTAR! 🌠";
    if (age < 35) return "You're off the charts! 📈";
    if (age < 50) return "You're absolutely legendary! 🔥";
    return "You're an eternal legend! ✨";
  }

  if (crushCount <= 50) {
    if (age < 13) return "You're a MEGA STAR! 🌟🌟🌟";
    if (age < 18) return "You're basically a god/goddess! 🏛️";
    if (age < 25) return "You've achieved crush infinity! ∞";
    if (age < 35) return "You're literally irresistible! 💘";
    if (age < 50) return "You're a living love magnet! 🧲💕";
    return "You're a timeless treasure! 💎";
  }

  // For extremely high counts
  if (age < 13) return "You're the ULTIMATE LEGEND! 🚀🚀🚀";
  if (age < 18) return "You've transcended popularity! 🌌";
  if (age < 25) return "You're a CRUSH SINGULARITY! 🌀";
  if (age < 35) return "You've broken all records! 🏅";
  if (age < 50) return "You're a CRUSH DEITY! 🛸";
  return "You're a COSMIC PHENOMENON! 🌌";
};

export default function Home() {
  const [age, setAge] = useState('');
  const [crushCount, setCrushCount] = useState<number | null>(null);
  const [isRevealing, setIsRevealing] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Generate a random crush count based on age
  const generateCrushCount = (ageValue: string) => {
    const ageNum = parseInt(ageValue);
    if (isNaN(ageNum) || ageNum < 1 || ageNum > 150) return null;
    
    // 50% chance to get 0 crushes
    if (Math.random() < 0.5) {
      return 0;
    }
    
    // Fun formula: base count + random multiplier based on age
    const baseCount = Math.floor(ageNum / 2);
    const randomMultiplier = Math.floor(Math.random() * (ageNum + 5));
    return Math.max(1, baseCount + randomMultiplier);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!age.trim()) return;

    const count = generateCrushCount(age);
    if (count === null) {
      alert('Please enter a valid age between 1 and 150!');
      return;
    }

    setIsRevealing(true);
    setCrushCount(count);
    setShowConfetti(true);

    // Play sound effect
    playSound();

    // Reset after animation
    setTimeout(() => {
      setIsRevealing(false);
      setShowConfetti(false);
    }, 2000);
  };

  const playSound = () => {
    // Create a fun beep sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const now = audioContext.currentTime;

    // Create multiple oscillators for a fun "ding" sound
    const osc1 = audioContext.createOscillator();
    const osc2 = audioContext.createOscillator();
    const gain = audioContext.createGain();

    osc1.frequency.setValueAtTime(800, now);
    osc1.frequency.exponentialRampToValueAtTime(600, now + 0.1);

    osc2.frequency.setValueAtTime(1200, now);
    osc2.frequency.exponentialRampToValueAtTime(900, now + 0.15);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(audioContext.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.1);
    osc2.stop(now + 0.15);
  };

  const handleReset = () => {
    setAge('');
    setCrushCount(null);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden relative">
      {/* Confetti animation */}
      <Confetti trigger={showConfetti} />

      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              backgroundColor: ['#FF006E', '#00F5FF', '#B537F2', '#39FF14'][i % 4],
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float-particles ${3 + Math.random() * 2}s ease-in infinite`,
              animationDelay: `${Math.random() * 2}s`,
              opacity: 0.6,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl">
          {/* Header */}
          <div className="text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Zap className="w-8 h-8 text-primary" style={{ filter: 'drop-shadow(0 0 8px #FF006E)' }} />
              <h1 className="text-5xl md:text-6xl font-bold tracking-wider" style={{
                color: '#FF006E',
                textShadow: '0 0 20px rgba(255, 0, 110, 0.8), 0 0 40px rgba(255, 0, 110, 0.4)',
              }}>
                CRUSH
              </h1>
              <Zap className="w-8 h-8 text-primary" style={{ filter: 'drop-shadow(0 0 8px #FF006E)' }} />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2" style={{
              color: '#00F5FF',
              textShadow: '0 0 15px rgba(0, 245, 255, 0.8)',
            }}>
              CALCULATOR
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mt-4">
              Discover how many people have a crush on you! 💕
            </p>
          </div>

          {/* Main container with asymmetric layout */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Input section - left side, slides in from left */}
            <div className="animate-in fade-in slide-in-from-left-8 duration-700" style={{ animationDelay: '0.2s' }}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="glow-border-cyan p-8 rounded-lg" style={{
                  backgroundColor: 'rgba(26, 31, 58, 0.8)',
                  backdropFilter: 'blur(10px)',
                }}>
                  <label htmlFor="age" className="block text-sm font-semibold mb-3 uppercase tracking-wider" style={{
                    color: '#00F5FF',
                    textShadow: '0 0 10px rgba(0, 245, 255, 0.6)',
                  }}>
                    Enter Your Age
                  </label>
                  <input
                    id="age"
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="e.g., 25"
                    min="1"
                    max="150"
                    className="w-full px-4 py-3 bg-background border-2 border-primary rounded-lg text-white text-lg font-bold text-center focus:outline-none transition-all"
                    style={{
                      color: '#FF006E',
                      borderColor: '#FF006E',
                      boxShadow: '0 0 15px rgba(255, 0, 110, 0.3)',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.boxShadow = '0 0 25px rgba(255, 0, 110, 0.6)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.boxShadow = '0 0 15px rgba(255, 0, 110, 0.3)';
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 font-bold text-lg uppercase tracking-wider rounded-lg transition-all duration-300 hover:scale-105 active:scale-95"
                  style={{
                    backgroundColor: '#FF006E',
                    color: '#0A0E27',
                    boxShadow: '0 0 20px rgba(255, 0, 110, 0.6)',
                    border: '2px solid #FF006E',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 40px rgba(255, 0, 110, 0.9), 0 0 60px rgba(0, 245, 255, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 20px rgba(255, 0, 110, 0.6)';
                  }}
                >
                  Calculate Now!
                </button>
              </form>
            </div>

            {/* Result section - right side, slides in from right */}
            <div className="animate-in fade-in slide-in-from-right-8 duration-700" style={{ animationDelay: '0.4s' }}>
              {crushCount !== null ? (
                <div
                  className={`glow-border p-8 rounded-lg text-center transition-all duration-500 ${
                    isRevealing ? 'animate-bounce' : ''
                  }`}
                  style={{
                    backgroundColor: 'rgba(26, 31, 58, 0.8)',
                    backdropFilter: 'blur(10px)',
                    animation: isRevealing ? 'bounce-scale 0.8s ease-out' : 'none',
                  }}
                >
                  <p className="text-sm uppercase tracking-widest mb-4" style={{
                    color: '#B537F2',
                    textShadow: '0 0 10px rgba(181, 55, 242, 0.6)',
                  }}>
                    Your Result
                  </p>
                  <div className="mb-6" style={{
                    animation: isRevealing ? 'counter-tick 0.6s ease-out' : 'none',
                  }}>
                    <div className="text-7xl md:text-8xl font-bold" style={{
                      color: '#FF006E',
                      textShadow: '0 0 30px rgba(255, 0, 110, 0.9), 0 0 60px rgba(0, 245, 255, 0.4)',
                    }}>
                      {crushCount}
                    </div>
                  </div>
                  <p className="text-xl md:text-2xl mb-6" style={{ color: '#00F5FF' }}>
                    {getAgeSpecificMessage(parseInt(age), crushCount)}
                  </p>
                  <div className="flex gap-3 justify-center">
                    <button
                      onClick={handleReset}
                      className="px-6 py-2 font-bold uppercase tracking-wider rounded-lg transition-all duration-300 hover:scale-105"
                      style={{
                        backgroundColor: 'transparent',
                        color: '#00F5FF',
                        border: '2px solid #00F5FF',
                        boxShadow: '0 0 15px rgba(0, 245, 255, 0.4)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 245, 255, 0.8)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 245, 255, 0.4)';
                      }}
                    >
                      Try Again
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  className="glow-border-cyan p-8 rounded-lg text-center"
                  style={{
                    backgroundColor: 'rgba(26, 31, 58, 0.8)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Heart className="w-16 h-16 mx-auto mb-4" style={{
                    color: '#B537F2',
                    filter: 'drop-shadow(0 0 10px #B537F2)',
                  }} />
                  <p className="text-lg" style={{ color: '#00F5FF' }}>
                    Enter your age and click "Calculate Now!" to find out! 💕
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-16 animate-in fade-in duration-1000" style={{ animationDelay: '0.6s' }}>
            <p className="text-sm text-gray-400 uppercase tracking-widest mb-8">
              ✨ Just for fun! ✨
            </p>
          </div>

          {/* Creator Section */}
          <div className="mt-20 pt-12 border-t-2" style={{ borderColor: 'rgba(0, 245, 255, 0.3)' }}>
            <div className="glow-border-cyan p-8 rounded-lg text-center" style={{
              backgroundColor: 'rgba(26, 31, 58, 0.6)',
              backdropFilter: 'blur(10px)',
            }}>
              <p className="text-xs uppercase tracking-widest mb-3" style={{
                color: '#B537F2',
                textShadow: '0 0 10px rgba(181, 55, 242, 0.6)',
              }}>
                Created with 💖
              </p>
              <h3 className="text-2xl md:text-3xl font-bold" style={{
                color: '#FF006E',
                textShadow: '0 0 15px rgba(255, 0, 110, 0.6)',
              }}>
                Made by Anisur Rahman Farazi
              </h3>
              <p className="text-sm text-gray-400 mt-4">
                A fun arcade-inspired crush calculator • Just for entertainment 🎮
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Audio element for reference */}
      <audio ref={audioRef} />
    </div>
  );
}

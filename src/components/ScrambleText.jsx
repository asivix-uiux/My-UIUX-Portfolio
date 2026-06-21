import { useState, useEffect, useRef } from 'react';

const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=';

export default function ScrambleText({ text, speed = 30, className = "" }) {
  const [displayText, setDisplayText] = useState('');
  const [isScrambling, setIsScrambling] = useState(true);
  const frameRef = useRef(0);
  const queueRef = useRef([]);

  useEffect(() => {
    let newQueue = [];
    for (let i = 0; i < text.length; i++) {
      const start = Math.floor(Math.random() * 40);
      const end = start + Math.floor(Math.random() * 40);
      newQueue.push({
        from: CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)],
        to: text[i],
        start,
        end,
        char: ''
      });
    }
    queueRef.current = newQueue;
    frameRef.current = 0;

    let animationFrameId;

    const update = () => {
      let output = '';
      let complete = 0;
      for (let i = 0, n = queueRef.current.length; i < n; i++) {
        let { from, to, start, end, char } = queueRef.current[i];
        if (frameRef.current >= end) {
          complete++;
          output += to;
        } else if (frameRef.current >= start) {
          if (!char || Math.random() < 0.28) {
            char = CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
            queueRef.current[i].char = char;
          }
          output += char;
        } else {
          output += from;
        }
      }

      setDisplayText(output);

      if (complete === queueRef.current.length) {
        setIsScrambling(false);
        cancelAnimationFrame(animationFrameId);
      } else {
        frameRef.current++;
        // Throttle speed slightly
        setTimeout(() => {
           animationFrameId = requestAnimationFrame(update);
        }, speed);
      }
    };

    update();

    return () => cancelAnimationFrame(animationFrameId);
  }, [text, speed]);

  return (
    <span className={`${className} ${isScrambling ? 'font-mono' : ''}`}>
      {displayText}
    </span>
  );
}

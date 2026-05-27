'use client';

import { useState, useEffect, useRef } from 'react';

interface TypedTextProps {
  strings: string[];
  typeSpeed?: number;
  backSpeed?: number;
  loop?: boolean;
}

export default function TypedText({
  strings,
  typeSpeed = 80,
  backSpeed = 50,
  loop = true,
}: TypedTextProps) {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const currentString = strings[currentIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        // تایپ کردن
        if (charIndex < currentString.length) {
          setDisplayText(currentString.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        } else {
          // پایان تایپ، شروع حذف بعد از مکث
          if (loop) {
            timeoutRef.current = setTimeout(() => {
              setIsDeleting(true);
            }, 1500);
          }
        }
      } else {
        // حذف کردن
        if (charIndex > 0) {
          setDisplayText(currentString.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        } else {
          // پایان حذف، رفتن به رشته بعدی
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % strings.length);
        }
      }
    };

    const speed = isDeleting ? backSpeed : typeSpeed;
    timeoutRef.current = setTimeout(handleTyping, speed);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [charIndex, isDeleting, currentIndex, strings, typeSpeed, backSpeed, loop]);

  return (
    <span className="font-mono text-blue-600 dark:text-blue-400">
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  );
}
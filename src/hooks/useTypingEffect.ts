import { useState, useEffect } from 'react';

export const useTypingEffect = (text: string, speed: number = 100, delay: number = 2000) => {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const handleType = () => {
      const fullText = text;
      
      if (!isDeleting && displayText === fullText) {
        // Pause at end
        timer = setTimeout(() => setIsDeleting(true), delay);
      } else if (isDeleting && displayText === '') {
        // Start typing again
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      } else {
        // Type or delete character
        const shouldDelete = isDeleting;
        const nextText = shouldDelete
          ? fullText.substring(0, displayText.length - 1)
          : fullText.substring(0, displayText.length + 1);

        timer = setTimeout(() => {
          setDisplayText(nextText);
        }, shouldDelete ? speed / 2 : speed);
      }
    };

    handleType();

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, text, speed, delay, loopNum]);

  return displayText;
};

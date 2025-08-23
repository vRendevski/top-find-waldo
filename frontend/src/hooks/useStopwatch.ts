import { useState, useEffect } from "react";

export default function useStopwatch(ms: number){
  const [ time, setTime ] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTime(prevTime => prevTime + ms), ms);
    return () => clearInterval(interval);
  }, [ms]);

  return time;
}
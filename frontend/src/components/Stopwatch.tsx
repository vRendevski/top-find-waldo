import useStopwatch from "@/hooks/useStopwatch";

type StopwatchFormat = "MinuteSecond"

interface StopwatchProps {
  format: StopwatchFormat,
  speed: number,
  className: string
}

function formatStopwatchTime(millisecondsElapsed: number, format: StopwatchFormat){
  function formatMinuteSecond(){
    const secondsElapsed = Math.floor(millisecondsElapsed / 1000);
    const minutesElapsed = Math.floor(secondsElapsed / 60);
    const secondsLeftover = Math.floor(secondsElapsed % 60);
    const minutesElapsedStr = String(minutesElapsed).padStart(2, '0');
    const secondsLeftoverStr = String(secondsLeftover).padStart(2, '0');
    return `${minutesElapsedStr}:${secondsLeftoverStr}`;
  }

  switch(format){
    case "MinuteSecond":
      return formatMinuteSecond();
    default: { 
      const _guard: never = format;
      return _guard; 
    }
  }
}

export default function Stopwatch({ format, speed, className }: StopwatchProps){
  const millisecondsElapsed = useStopwatch(speed);
  const time = formatStopwatchTime(millisecondsElapsed, format);

  return (
    <h1 className={className}>{time}</h1>
  )
}
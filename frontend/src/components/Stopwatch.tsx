import useStopwatch from "@/hooks/useStopwatch";
import {
  formatMinuteSecond 
} from "@/utils/formatTime"

type StopwatchFormat = "MinuteSecond"

interface StopwatchProps {
  format: StopwatchFormat,
  speed: number,
  className: string
}

function formatStopwatchTime(millisecondsElapsed: number, format: StopwatchFormat){
  switch(format){
    case "MinuteSecond":
      return formatMinuteSecond(millisecondsElapsed);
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
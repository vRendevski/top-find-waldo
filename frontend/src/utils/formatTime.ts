export function formatMinuteSecond(millisecondsElapsed: number){
  const secondsElapsed = Math.floor(millisecondsElapsed / 1000);
  const minutesElapsed = Math.floor(secondsElapsed / 60);
  const secondsLeftover = Math.floor(secondsElapsed % 60);
  const minutesElapsedStr = String(minutesElapsed).padStart(2, '0');
  const secondsLeftoverStr = String(secondsLeftover).padStart(2, '0');
  return `${minutesElapsedStr}:${secondsLeftoverStr}`;
}
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Pomodoro = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<"work" | "break">("work");

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      if (mode === "work") {
        setMode("break");
        setTimeLeft(5 * 60);
      } else {
        setMode("work");
        setTimeLeft(25 * 60);
      }
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(mode === "work" ? 25 * 60 : 5 * 60);
  };

  const switchMode = (newMode: "work" | "break") => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(newMode === "work" ? 25 * 60 : 5 * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-muted">
      <div className="w-full max-w-md px-6">
        <div className="rounded-2xl border bg-card p-8 shadow-elegant animate-in fade-in zoom-in duration-500">
          <div className="flex justify-between items-center mb-4">
            <Link to="/">
              <Button variant="ghost" size="sm">← Home</Button>
            </Link>
            <h1 className="text-2xl font-bold">Pomodoro Timer</h1>
          </div>
          <p className="mb-6 text-center text-muted-foreground">
            {mode === "work" ? "Focus time" : "Break time"}
          </p>

          <div className="flex justify-center gap-2 mb-8">
            <Button
              variant={mode === "work" ? "default" : "outline"}
              onClick={() => switchMode("work")}
            >
              Work
            </Button>
            <Button
              variant={mode === "break" ? "default" : "outline"}
              onClick={() => switchMode("break")}
            >
              Break
            </Button>
          </div>

          <div className="text-center mb-8">
            <div className="text-7xl font-bold font-mono">{formatTime(timeLeft)}</div>
          </div>

          <div className="flex gap-4 justify-center">
            <Button onClick={toggleTimer} size="lg" className="w-24">
              {isRunning ? "Pause" : "Start"}
            </Button>
            <Button onClick={resetTimer} variant="outline" size="lg" className="w-24">
              Reset
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pomodoro;

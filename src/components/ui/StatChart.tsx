export default function StatChart() {
  return (
    <div className="h-20 w-full">
      <svg viewBox="0 0 100 40" className="w-full h-full">
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.15" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path 
          d="M0 35 C 20 32, 30 10, 50 15 S 80 5, 100 8" 
          fill="none" 
          stroke="hsl(var(--accent))" 
          strokeWidth="1.5" 
        />
        <path 
          d="M0 35 C 20 32, 30 10, 50 15 S 80 5, 100 8 L 100 40 L 0 40 Z" 
          fill="url(#chartGradient)" 
        />
      </svg>
    </div>
  );
}
export default function HireMeCircle() {
  const text = "Web Designer • UI/UX Developer • ";
  return (
    <div className="relative w-40 h-40 flex items-center justify-center">
      {/* Rotating circular text */}
      <div className="absolute inset-0 animate-spin" style={{ animationDuration: "12s" }}>
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            <path
              id="circlePath"
              d="M 100,100 m -75,0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
            />
          </defs>

          <text fill="black" fontSize="30" letterSpacing="2">
            <textPath href="#circlePath">
              {text.repeat(3)}
            </textPath>
          </text>
        </svg>
      </div>

      {/* Center button */}
      <button className="z-10 w-20 h-20 rounded-full border border-black flex items-center justify-center text-sm font-medium hover:bg-black hover:text-white transition">
        Hire Me
      </button>
    </div>
  );
}

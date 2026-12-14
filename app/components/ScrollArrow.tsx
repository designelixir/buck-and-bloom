"use client";

export default function ScrollArrow() {
  const handleClick = () => {
    window.scrollBy({ top: window.innerHeight * 0.75, behavior: "smooth" });
  };

  return (
    <div className="flex-center-center full-width">
    <button type="button" onClick={handleClick} className="scroll-arrow" aria-label="Scroll down">
      <svg viewBox="0 0 24 24" width="36" height="36" fill="none"
           stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </button>
    </div>
  );
}
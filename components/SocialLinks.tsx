const icons = {
  linkedin: "M4 4h4v16H4zM6 2a2 2 0 110 4 2 2 0 010-4zM10 8h4v2c.6-1.2 2-2.2 4-2.2 4 0 4.6 2.6 4.6 6V20h-4v-5.6c0-1.4 0-3.2-2-3.2s-2.4 1.5-2.4 3.1V20h-4z",
  x: "M3 3h4.5l4.2 6 5-6H20l-6.6 7.8L21 21h-4.5l-4.6-6.4L6.4 21H4l7-8.3z",
  facebook: "M14 8h3V4h-3c-2.8 0-4 1.8-4 4.4V11H7v4h3v7h4v-7h3l1-4h-4V8.6c0-.4.2-.6 1-.6z",
};

const labels: Record<string, string> = {
  linkedin: "LinkedIn",
  x: "X",
  facebook: "Facebook",
};

export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={className}>
      {Object.entries(icons).map(([name, d]) => (
        <a key={name} href={`https://www.${name === "x" ? "x" : name}.com/`} className="social" aria-label={labels[name]}>
          <svg width="20" height="20" viewBox="0 0 24 24"><path d={d} fill="currentColor" /></svg>
        </a>
      ))}
    </div>
  );
}

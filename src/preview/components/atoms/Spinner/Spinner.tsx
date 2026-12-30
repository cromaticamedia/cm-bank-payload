export default function Spinner({ size = 56 }: { size?: number }) {
  return (
    <div className="relative mr-2" style={{ width: size, height: size }}>
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-[4px] h-3 rounded-full bg-neutral-200 dark:bg-secondary-600"
          style={{
            top: '50%',
            left: '50%',
            transform: `rotate(${i * 30}deg) translateY(-120%)`,
            transformOrigin: '50% 80%',
            opacity: 0.1,
            animation: `spinner-fade 1.2s steps(1, end) infinite`,
            animationDelay: `${(i / 12) * 1.2}s`,
          }}
        />
      ))}
    </div>
  )
}

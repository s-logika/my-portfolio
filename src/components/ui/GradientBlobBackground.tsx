export default function GradientBlobBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/40 blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-16 h-80 w-80 rounded-full bg-secondary/40 blur-3xl animate-blob [animation-delay:-4s]" />
      <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-accent/30 blur-3xl animate-blob [animation-delay:-8s]" />
    </div>
  );
}

const variants = {
  primary: "bg-hero-glow text-white shadow-halo hover:brightness-110",
  secondary: "border border-zinc-300 bg-white text-ink hover:bg-clay",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

export default function Button({ variant = "primary", className = "", ...props }) {
  return (
    <button
      className={`rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}

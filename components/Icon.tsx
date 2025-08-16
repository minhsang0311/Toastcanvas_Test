
export default function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <div className={`w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center ${className || ""}`}>
      <span className="text-indigo-600 font-bold text-xl">{name[0]}</span>
    </div>
  );
}

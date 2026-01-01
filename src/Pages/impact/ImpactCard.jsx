export default function ImpactCard({ title, icon, children, animate, className }) {
  return (
    <div
      className={`p-6 space-y-1 rounded-xl shadow-md transition-transform 
                  ${animate ? "hover:scale-105" : ""} ${className}`}
    >
      <h3 className="text-xl font-bold flex text-center gap-2 mb-4">
        <span className="bg-clip-text text-transparent bg-gradient-to-b from-[#C33764] to-[#1D2671] font-extrabold text-lg">{icon} {title}</span>
      </h3>
      
      {children}
    </div>
  );
}
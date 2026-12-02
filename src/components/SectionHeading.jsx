export default function SectionHeading({ number, title, className = 'mb-7' }) {
  return (
    <h2 className={`text-[13px] font-mono-meta uppercase tracking-wider text-secondary-body flex items-center gap-2 ${className}`}>
      <span className="text-[#EB3D35]">{number}</span>
      <span>{title}</span>
    </h2>
  );
}

export default function TimelineItem({ title, description, aside }) {
  return (
    <div className="timeline-node flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
      <div>
        <h3 className="text-[16px] font-medium text-primary-body">{title}</h3>
        {description && <p className="text-[14.5px] text-secondary-body mt-1 leading-relaxed">{description}</p>}
      </div>
      {aside}
    </div>
  );
}

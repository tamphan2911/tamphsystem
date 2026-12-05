import { getCourseIcon } from "../lib/courseIcons";

export function CourseArtwork({
  icon, title, className = "",
}: { icon: string | null; title: string; className?: string }) {
  const Icon = getCourseIcon(icon, title);
  return (
    <div aria-hidden="true" className={`relative isolate grid place-items-center overflow-hidden bg-learn-raised ${className}`}>
      <div className="learn-blueprint absolute inset-0" />
      <div className="relative grid size-12 place-items-center rounded-lg border border-learn-accent/40 bg-learn-hover text-learn-accent">
        <Icon className="size-6" strokeWidth={1.5} />
      </div>
    </div>
  );
}

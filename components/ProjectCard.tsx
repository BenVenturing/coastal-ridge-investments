import Image from "next/image";
import { Badge } from "./Badge";
import { Card } from "./Card";

interface ProjectStat {
  label: string;
  value: string;
}

interface ProjectCardProps {
  name: string;
  location: string;
  headline: string;
  tags: string[];
  status: string;
  image: string;
  stats: ProjectStat[];
}

export function ProjectCard({
  name,
  location,
  headline,
  tags,
  status,
  image,
  stats
}: ProjectCardProps) {
  return (
    <Card className="flex h-full flex-col gap-6">
      <div className="space-y-4">
        <div className="overflow-hidden rounded-2xl bg-sand">
          {/* Recommended final image size: 1200x720 */}
          <Image
            src={image}
            alt={name}
            width={1200}
            height={720}
            className="h-56 w-full object-cover"
          />
        </div>
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{status}</Badge>
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs uppercase tracking-[0.2em] text-slate"
              >
                {tag}
              </span>
            ))}
          </div>
          <h3 className="text-2xl font-display">{name}</h3>
          <p className="text-sm uppercase tracking-[0.2em] text-ocean">
            {location}
          </p>
          <p className="text-base text-slate">{headline}</p>
        </div>
      </div>
      <div className="mt-auto grid gap-4 pt-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-lg font-semibold text-ink">{stat.value}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-slate">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}

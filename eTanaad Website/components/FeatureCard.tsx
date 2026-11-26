import { FeatureIcon } from "@/components/IconMap";
import type { FeatureItem } from "@/types";

interface FeatureCardProps {
  feature: FeatureItem;
}

export function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <div className="group rounded-[14px] border border-border-subtle bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] bg-emerald-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
        <FeatureIcon name={feature.icon} className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-navy">{feature.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
        {feature.description}
      </p>
    </div>
  );
}

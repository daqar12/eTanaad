import {
  BarChart3,
  Boxes,
  Package,
  Receipt,
  ShoppingBag,
  ShoppingCart,
  Truck,
  UserCheck,
  Users,
  Wallet,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/types";

const ICON_COMPONENTS: Record<IconName, React.ComponentType<LucideProps>> = {
  ShoppingCart,
  Boxes,
  Package,
  Users,
  Wallet,
  Receipt,
  BarChart3,
  UserCheck,
  Truck,
  ShoppingBag,
};

interface FeatureIconProps extends LucideProps {
  name: IconName;
}

export function FeatureIcon({ name, className, ...props }: FeatureIconProps) {
  const Icon = ICON_COMPONENTS[name];
  return <Icon className={className} {...props} />;
}

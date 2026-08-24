import {
  User,
  Phone,
  Smartphone,
  Cpu,
  Globe,
  Landmark,
  Wallet,
  RadioTower,
  MapPin,
  AtSign,
  type LucideIcon,
} from "lucide-react";
import { EntityType } from "@/lib/types";

export const entityIconMap: Record<EntityType, LucideIcon> = {
  person: User,
  phone: Phone,
  sim: Smartphone,
  device: Cpu,
  ip: Globe,
  account: Landmark,
  upi: Wallet,
  tower: RadioTower,
  location: MapPin,
  social: AtSign,
};

export const entityColorMap: Record<EntityType, string> = {
  person: "#3DD6D0",
  phone: "#8B7FF2",
  sim: "#8B7FF2",
  device: "#F2B84B",
  ip: "#F2B84B",
  account: "#59C58A",
  upi: "#59C58A",
  tower: "#93A0BD",
  location: "#93A0BD",
  social: "#EF6262",
};

export const entityTypeLabel: Record<EntityType, string> = {
  person: "Person",
  phone: "Phone",
  sim: "SIM",
  device: "Device",
  ip: "IP Address",
  account: "Bank Account",
  upi: "UPI ID",
  tower: "Tower",
  location: "Location",
  social: "Social",
};

export function EntityIcon({ type, size = 14, className }: { type: EntityType; size?: number; className?: string }) {
  const Icon = entityIconMap[type];
  return <Icon size={size} className={className} style={{ color: entityColorMap[type] }} />;
}

import { ReactNode } from "react";

interface SidebarCardProps {
  children: ReactNode;
  bgColor?: string;
  borderColor?: string;
}

export default function SidebarCard({
  children,
  bgColor = "bg-white",
  borderColor = "border-gray-100",
}: SidebarCardProps) {
  return (
    <div
      className={`${bgColor} rounded-lg shadow-sm border ${borderColor} p-6`}
    >
      {children}
    </div>
  );
}

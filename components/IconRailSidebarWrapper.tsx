"use client";
import IconRailSidebar from "@/components/sideBar";

export default function IconRailSidebarWrapper({
  items,
  initials,
  rootHref,
  switchHref,
  switchLabel,
  badgeColor,
}: {
  items: any[];
  initials: string;
  rootHref: string;
  switchHref: string;
  switchLabel: string;
  badgeColor: string;
}) {
  return (
    <IconRailSidebar
      initials={initials}
      badgeColor={badgeColor}
      items={items}
      rootHref={rootHref}
      switchHref={switchHref}
      switchLabel={switchLabel}
    />
  );
}

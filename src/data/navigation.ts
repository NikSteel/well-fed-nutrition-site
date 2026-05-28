export const HEADER_HEIGHT = "72px";
export const HEADER_ALWAYS_SHOW_TOP = 150;

export interface NavItem {
    label: string,
    href: string,
    priority?: number,
    changes?: "monthly" | "daily" | "weekly" | "always" | "hourly" | "yearly" | "never" | undefined;
    submenu?: NavItem[]
}

export const _navItems: NavItem[] = [
    { label: "Meet Alexandra", href: "/meet-alex", priority: 0.9, changes: "monthly" },
    { label: "Services & Pricing", href: "/services", priority: 0.9, changes: "monthly" },
    { label: "The Well-Fed Cookbook", href: "/cookbook", priority: 0.9, changes: "weekly" },
    { label: "Contact Me", href: "/contact", priority: 0.9, changes: "monthly" }
];
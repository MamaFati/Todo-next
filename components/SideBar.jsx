// ...existing code...
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaTasks, FaList, FaRegCalendarAlt, FaChartBar } from "react-icons/fa";

const SideBar = ({ collapsed, setActiveKey }) => {
  const pathname = usePathname();

  const SIDEBAR_ITEMS = [
    { key: "overview", label: "Overview", icon: FaList, href: "/dashboard" },
    { key: "tasks", label: "Tasks", icon: FaTasks, href: "/dashboard/task" },
    {
      key: "calendar",
      label: "Calendar",
      icon: FaRegCalendarAlt,
      href: "/calendar",
    },
    {
      key: "analytics",
      label: "Analytics",
      icon: FaChartBar,
      href: "/analytics",
    },
  ];

  return (
    <aside
      className={`h-screen sticky top-0 p-4 flex flex-col gap-4 shadow-lg bg-white ${
        collapsed ? "w-16" : "w-40"
      }`}
    >
      <nav className="flex-1">
        <ul className="flex flex-col gap-3">
          {SIDEBAR_ITEMS.map((it) => {
            const Icon = it.icon;
            const active =
              pathname === it.href || pathname?.startsWith(it.href + "/");
            return (
              <li key={it.key}>
                <Link
                  href={it.href}
                  className={`w-full flex items-center gap-3 p-2 rounded-md hover:bg-gray-50 transition-colors ${
                    active
                      ? "bg-blue-50 font-semibold text-blue-700"
                      : "text-gray-700"
                  }`}
                  onClick={() => setActiveKey?.(it.key)}
                >
                  <Icon className="text-lg" />
                  {!collapsed && <span>{it.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default SideBar;
// ...existing code...

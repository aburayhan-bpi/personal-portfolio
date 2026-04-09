export const SIDEBAR_ITEMS = [
  // Shared
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: "LayoutDashboard",
    roles: ["ADMIN"],
  },

  // ===== ADMIN =====
  {
    id: "user-management",
    label: "User Management",
    href: "/dashboard/user-management",
    icon: "Users",
    roles: ["ADMIN"],
  },
  {
    id: "subscription",
    label: "Subscription",
    href: "/dashboard/subscription",
    icon: "CircleDollarSign",
    roles: ["ADMIN"],
  },
  {
    id: "categories",
    label: "Categories",
    href: "/dashboard/categories",
    icon: "FileText",
    roles: ["ADMIN"],
  },
  {
    id: "vouchers",
    label: "Vouchers",
    href: "/dashboard/vouchers",
    icon: "HiOutlineCheckBadge",
    roles: ["ADMIN"],
  },
  {
    id: "setting",
    label: "Setting",
    href: "/dashboard/setting",
    icon: "Settings",
    roles: ["ADMIN"],
  },
];

// Gender
// Expected 'MALE' | 'FEMALE' | 'NOT_PREFERRED' | 'OTHER'

export const GENDERS = [
  { id: "MALE", label: "MALE", value: "MALE" },
  { id: "FEMALE", label: "FEMALE", value: "FEMALE" },
  { id: "NOT_PREFERRED", label: "NOT_PREFERRED", value: "NOT_PREFERRED" },
  { id: "OTHER", label: "OTHER", value: "OTHER" },
];

export const WEBSITE_DETAILS = {
  SITE_NAME: "Puno Smart",

  // Brand
  SITE_ONLY_NAME: "Puno Smart",
  SITE_DESCRIPTION: "Admin Dashboard",
  SITE_DESC:
    "Admin platform for Puno Smart connecting employers with workers across Albania and Kosovo for fast daily, weekly, and short-term jobs.",

  // Website Titles
  SITE_DASHBOARD_TITLE: "Puno Smart Admin",
  SITE_DASHBOARD_SUBTITLE: "Jobs Platform Dashboard",

  // Assets
  SITE_LOGO: "/logo.png",
  // SITE_FAVICON: "/favicon.ico",

  // Placeholders
  AVATAR1: "/placeholder/avatar1.jpg",
  AVATAR2: "/placeholder/avatar2.jpg",
};

export const paginationLimit = 25;

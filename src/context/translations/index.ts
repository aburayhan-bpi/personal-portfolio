import { authEn } from "./en/auth";
import { categoriesEn } from "./en/categories";
import { commonEn } from "./en/common";
import { dashboardEn } from "./en/dashboard";
import { homeEn } from "./en/home";
import { settingEn } from "./en/setting";
import { sidebarEn } from "./en/sidebar";
import { subscriptionEn } from "./en/subscription";
import { userManagementEn } from "./en/user-management";
import { vouchersEn } from "./en/vouchers";
import { authSq } from "./sq/auth";
import { categoriesSq } from "./sq/categories";
import { commonSq } from "./sq/common";
import { dashboardSq } from "./sq/dashboard";
import { homeSq } from "./sq/home";
import { settingSq } from "./sq/setting";
import { sidebarSq } from "./sq/sidebar";
import { subscriptionSq } from "./sq/subscription";
import { userManagementSq } from "./sq/user-management";
import { vouchersSq } from "./sq/vouchers";
import { type DashboardLanguage, type TranslationBundle } from "./types";

export type { DashboardLanguage, TranslationKey } from "./types";

export const translations = {
  en: {
    ...commonEn,
    ...sidebarEn,
    ...dashboardEn,
    ...homeEn,
    ...categoriesEn,
    ...userManagementEn,
    ...vouchersEn,
    ...subscriptionEn,
    ...authEn,
    ...settingEn,
  },
  sq: {
    ...commonSq,
    ...sidebarSq,
    ...dashboardSq,
    ...homeSq,
    ...categoriesSq,
    ...userManagementSq,
    ...vouchersSq,
    ...subscriptionSq,
    ...authSq,
    ...settingSq,
  },
} satisfies Record<DashboardLanguage, TranslationBundle>;

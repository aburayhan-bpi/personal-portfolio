export interface IMeta {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
  totalPages?: number;
}

export enum StatusEnum {
  ACTIVE = "ACTIVE",
  COMPLETED = "COMPLETED",
  PENDING = "PENDING",
  CANCELLED = "CANCELLED",
  INACTIVE = "INACTIVE",
  DISPUTED = "DISPUTED",
  DISABLED = "DISABLED",
  DISABILITES_CARE = "DISABILITES_CARE",
  SCHEDULED = "SCHEDULED",
  ERROR = "ERROR",
  FAILED = "FAILED",
  SUCCESS = "SUCCESS",
  UNKNOWN = "UNKNOWN",

  IN_PROGRESS = "IN_PROGRESS",
}

export const enum IRole {
  ADMIN = "ADMIN",
}

export const enum IUserRole {
  CUSTOMER = "CUSTOMER",
  STAFF = "STAFF",
}

export const enum IGender {
  MALE = "MALE",
  FEMALE = "FEMALE",
  OTHER = "OTHER",
}

export const enum IUserStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  BLOCKED = "BLOCKED",
}

export const enum IServiceCategory {
  DISABILITES_CARE = "DISABILITES_CARE",
  AGE_CARE = "AGE_CARE",
}

export const enum IShiftType {
  MORNING = "MORNING",
  EVENING = "EVENING",
  NIGHT = "NIGHT",
}

export const enum ICertification {
  NDIS_WORKER_SCREENING = "NDIS_WORKER_SCREENING",
  MANUAL_HANDLING = "MANUAL_HANDLING",
  MEDICATION_ADMINISTRATION = "MEDICATION_ADMINISTRATION",
}

export const enum ILanguage {
  ENGLISH = "ENGLISH",
  GREEK = "GREEK",
  SPANISH = "SPANISH",
  FRENCH = "FRENCH",
}

export interface IBaseResponse<T = void> {
  success: boolean;
  statusCode: number;
  message: string;
  meta?: IMeta;
  data?: T;
}

export interface ChildrenProps {
  children: React.ReactNode;
}

// auth flow types

// Login Types
export interface ILoginPayload {
  email: string;
  password: string;
}

export type ILoginResponse = IBaseResponse<{ accessToken: string }>;

// Get Profile Types

export interface IAdminProfile {
  id: string;
  email: string;
  role: IRole;

  firstName: string;
  lastName: string;

  profileImage: string;

  phoneNumber: string | null;
  gender: IGender | null;
  status: "ACTIVE";
  staff: string | null;
  customer: string | null;
  address: string[];
}

export type IGetProfileResponse = IBaseResponse<IAdminProfile>;

// ===================
// Password Change Types

// Forgot types
export interface IForgotPasswordPayload {
  email: string;
}
export type IForgotPasswordResponse = IBaseResponse;

// Resend OTP
export interface IResendOTPReqBody {
  email: string;
}
// export interface IResendOTPBaseResponse {
//   success: boolean;
//   statusCode: number;
//   message: string;
// }
export type IResendOTPBaseResponse = IBaseResponse;

// Reset Password
// export interface IResetPasswordPayload {
//   newPassword: string;
//   confirmPassword: string;
// }
export interface IResetPasswordPayload {
  newPassword: string;
  confirmPassword: string;
  token: string;
}

export type IResetPasswordResponse = IBaseResponse;

// Verify OTP type
export interface IVerifyOTPPayload {
  email: string;
  otp: string;
}

export type IVerifyOTPResponse = IBaseResponse<{ accessToken: string }>;

// DASHBOARD ROUTES TYPES START

export interface IChartData {
  month: string;
  shifts: number;
}

export interface IDashboardStats {
  totalUsers: number;
  activeStaff: number;
  pendingVerifications: number;
  ongoingShifts: number;
  chartData: IChartData[];
}

export type IDashboardStatsResponse = IBaseResponse<IDashboardStats>;

// Recent Shifts & All Shifts Types
export const enum IShiftStatus {
  SCHEDULED = "SCHEDULED",
  IN_PROGRESS = "IN_PROGRESS",
  CANCELLED = "CANCELLED",
  COMPLETED = "COMPLETED",
}

export interface IShiftsStats {
  totalShifts: number;
  assignedStaffInShift: number;
  shiftsCompletedInThisMonth: number;
  totalCancelShifts: number;
}

export interface IShift {
  id: string;
  createdAt: string;
  status: IShiftStatus;
  staff: {
    firstName: string;
    lastName: string;
    email: string;
    profileImage: string;
  };
  customer: {
    firstName: string;
    lastName: string;
  };
  serviceCategory: IServiceCategory[];
  aiSummary: string | null;
}

export type IRecentShiftsResponse = IBaseResponse<IShift[]>;
export type IShiftsResponse = IBaseResponse<IShift[]>;
export type IShiftsStatsResponse = IBaseResponse<IShiftsStats>;

// Users Types

export interface IUsersStats {
  totalRegisteredUser: number;
  activeStaff: number;
  activeClient: number;
  lastWeekSignUp: number;
}

export type IUsersStatsResponse = IBaseResponse<IUsersStats>;

export interface IUser {
  id: string;
  about: string | null;
  canResetPassword: boolean;
  email: string;
  fcmToken: string | null;
  firstName: string;
  gender: IGender;
  isDeleted: boolean;
  isResetPassword: boolean;
  isVerified: boolean;
  isBlocked: boolean;
  lastName: string;
  phoneNumber: string;
  profileImage: string | null;
  role: IUserRole;
  status: IUserStatus;
  portalSettings: string | null;
  createdAt: string;
  updatedAt: string;
}

export type IUsersResponse = IBaseResponse<IUser[]>;

// Block user
export interface IBlockUserPayload {
  userId: string;
}

export type IBlockUserResponse = IBaseResponse;

// unblock user
export interface IUnblockUserPayload {
  userId: string;
}

export type IUnblockUserResponse = IBaseResponse;

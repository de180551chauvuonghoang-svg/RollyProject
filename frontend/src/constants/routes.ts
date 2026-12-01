export const APP_ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",

  // 1. Employee Portal (Nhân viên / Học viên)
  EMPLOYEE_COURSES: "/courses",
  EMPLOYEE_LESSON: "/courses/lesson",
  EMPLOYEE_QUIZ: "/courses/quiz",
  EMPLOYEE_QUIZ_RESULT: "/courses/quiz/result",
  EMPLOYEE_ROLEPLAY: "/roleplay",
  EMPLOYEE_ROLEPLAY_SESSION: "/roleplay/session",
  EMPLOYEE_ROLEPLAY_FEEDBACK: "/roleplay/feedback",
  EMPLOYEE_HISTORY: "/history",
  EMPLOYEE_PROFILE: "/profile",
  EMPLOYEE_SETTINGS: "/settings",

  // 2. Client Portal (Quản lý / Chủ nhà hàng)
  CLIENT_DASHBOARD: "/client/dashboard",
  CLIENT_EMPLOYEES: "/client/employees",
  CLIENT_EMPLOYEES_ALL: "/client/employees/all",
  CLIENT_EMPLOYEES_DETAIL: "/client/employees/detail",
  CLIENT_SOP: "/client/sop-library",
  CLIENT_SCENARIOS: "/client/scenarios",
  CLIENT_SCENARIOS_DASHBOARD: "/client/scenarios/dashboard",
  CLIENT_SCENARIOS_VIEW: "/client/scenarios/view",
  CLIENT_SCENARIOS_EDIT: "/client/scenarios/edit",
  CLIENT_REPORTS: "/client/reports",
  CLIENT_SETTINGS: "/client/settings",

  // Aliases for compatibility
  COURSES: "/courses",
  ROLEPLAY: "/roleplay",
  DASHBOARD: "/courses",
} as const;

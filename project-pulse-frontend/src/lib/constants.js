export const ROLES = {
  ADMIN: 'admin',
  EMPLOYEE: 'employee',
  CLIENT: 'client'
};

export const PROJECT_STATUS = {
  ON_TRACK: 'On Track',
  AT_RISK: 'At Risk',
  CRITICAL: 'Critical',
  COMPLETED: 'Completed'
};

export const RISK_SEVERITY = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  CRITICAL: 'Critical'
};

export const HEALTH_SCORE_RANGES = {
  ON_TRACK: { min: 80, max: 100 },
  AT_RISK: { min: 60, max: 79 },
  CRITICAL: { min: 0, max: 59 }
};

export const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
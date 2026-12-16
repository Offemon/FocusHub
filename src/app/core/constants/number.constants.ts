export const NumericalConstants = {
  PomodoroFocusDuration: 25,
  PomodoroBreakDuration: 5,
  PomodoroMinFocusDuration: 10,
  InitialPageNumber: 1,
  TodoCardGridPagedSize: 16,
  TodoCardGridVirtualSize: 8
} as const;

export type NumConsts = typeof NumericalConstants[keyof typeof NumericalConstants];

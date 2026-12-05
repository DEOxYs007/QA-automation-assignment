export const users = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  problem: 'problem_user',
  performanceGlitch: 'performance_glitch_user',
} as const;

export const password = 'secret_sauce';
export const apiBaseUrl = process.env.API_BASE_URL ?? 'https://restful-booker.herokuapp.com';

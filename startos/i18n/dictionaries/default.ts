export const DEFAULT_LANG = 'en_US'
const dict = {
  'Web Interface': 0,
  'The web interface is ready': 1,
  'The web interface is not ready': 2,
  'The database is ready.': 3,
  'Waiting for the database.': 4,
  'Map fields and manage farm records.': 5,
  'Set admin password': 6,
  'Generate the farm administrator password.': 7,
  'This replaces the administrator password when the service starts.': 8,
  'Admin credentials': 9,
  'Sign in after the web interface is ready.': 10,
  Username: 11,
  Password: 12,
  'Create the administrator password to open farmOS.': 13,
  'Scheduled maintenance': 14,
  'The maintenance runner is active.': 15,
  'Waiting for scheduled maintenance.': 16,
} as const
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict

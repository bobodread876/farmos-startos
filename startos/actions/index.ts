import { sdk } from '../sdk'
import { newPassword, settings } from '../utils'
import { i18n } from '../i18n'

export const setAdminPassword = sdk.Action.withoutInput(
  'set-admin-password',
  async ({ effects }) => ({
    name: i18n('Set admin password'),
    description: i18n('Generate the farm administrator password.'),
    warning: (await settings.read((s) => s.adminPassword).const(effects))
      ? i18n(
          'This replaces the administrator password when the service starts.',
        )
      : null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),
  async ({ effects }) => {
    const adminPassword = newPassword()
    await settings.merge(effects, { adminPassword })
    return {
      version: '1' as const,
      title: i18n('Admin credentials'),
      message: i18n('Sign in after the web interface is ready.'),
      result: {
        type: 'group' as const,
        value: [
          {
            type: 'single' as const,
            name: i18n('Username'),
            description: null,
            value: 'admin',
            masked: false,
            copyable: true,
            qr: false,
            launchable: false,
          },
          {
            type: 'single' as const,
            name: i18n('Password'),
            description: null,
            value: adminPassword,
            masked: true,
            copyable: true,
            qr: false,
            launchable: false,
          },
        ],
      },
    }
  },
)
export const actions = sdk.Actions.of().addAction(setAdminPassword)

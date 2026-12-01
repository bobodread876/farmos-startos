import { sdk } from '../sdk'
import { dependencies } from '../dependencies'
import { setInterfaces } from '../interfaces'
import { versionGraph } from '../versions'
import { actions } from '../actions'
import { restoreInit } from '../backups'

import { settings, newPassword } from '../utils'
import { i18n } from '../i18n'
import { setAdminPassword } from '../actions'

const seedDatabase = sdk.setupOnInit(async (effects, kind) => {
  if (kind === 'install' && !(await settings.read().once()))
    await settings.write(effects, { dbPassword: newPassword() })
})
const adminTask = sdk.setupOnInit(async (effects) => {
  if (!(await settings.read((s) => s.adminPassword).const(effects)))
    await sdk.action.createOwnTask(effects, setAdminPassword, 'critical', {
      reason: i18n('Create the administrator password to open farmOS.'),
    })
})

export const init = sdk.setupInit(
  restoreInit,
  versionGraph,
  seedDatabase,
  adminTask,
  setInterfaces,
  actions,
  dependencies,
)

export const uninit = sdk.setupUninit(versionGraph)

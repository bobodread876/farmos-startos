import { sdk } from './sdk'
import { settings } from './utils'

export const { createBackup, restoreInit } = sdk.setupBackups(async () =>
  sdk.Backups.withPgDump({
    imageId: 'postgres',
    dbVolume: 'database',
    mountpoint: '/var/lib/postgresql/data',
    pgdataPath: '/pgdata',
    user: 'farm',
    database: 'farm',
    password: async () => {
      const stored = await settings.read().once()
      if (!stored) throw new Error('Database credentials are missing.')
      return stored.dbPassword
    },
  })
    .addVolume('store')
    .addVolume('sites')
    .addVolume('private')
    .addVolume('keys'),
)

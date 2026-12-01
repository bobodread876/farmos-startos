import { sdk } from './sdk'
import { settings } from './utils'
import { i18n } from './i18n'

export const main = sdk.setupMain(async ({ effects }) => {
  const config = await settings.read().const(effects)
  if (!config) throw new Error('Database credentials are missing.')
  const database = sdk.SubContainer.of(
    effects,
    { imageId: 'postgres' },
    sdk.Mounts.of()
      .mountAssets({ subpath: null, mountpoint: '/opt/startos' })
      .mountVolume({
        volumeId: 'database',
        subpath: null,
        mountpoint: '/var/lib/postgresql/data',
        readonly: false,
      }),
    'database',
  )
  const db = sdk.Daemons.of(effects).addDaemon('postgres', {
    subcontainer: database,
    exec: {
      command: sdk.useEntrypoint([
        'postgres',
        '-c',
        'listen_addresses=127.0.0.1',
        '-c',
        'hba_file=/opt/startos/pg_hba.conf',
      ]),
      runAsInit: true,
      env: {
        PGDATA: '/var/lib/postgresql/data/pgdata',
        POSTGRES_USER: 'farm',
        POSTGRES_DB: 'farm',
        POSTGRES_PASSWORD: config.dbPassword,
      },
    },
    ready: {
      display: 'PostgreSQL',
      gracePeriod: 180000,
      fn: () =>
        sdk.healthCheck.runHealthScript(
          ['pg_isready', '-h', '127.0.0.1', '-U', 'farm', '-d', 'farm'],
          database,
          {
            message: () => i18n('The database is ready.'),
            errorMessage: i18n('Waiting for the database.'),
          },
        ),
    },
    requires: [],
  })
  if (!config.adminPassword) return db
  const mounts = sdk.Mounts.of()
    .mountAssets({ subpath: null, mountpoint: '/opt/startos' })
    .mountVolume({
      volumeId: 'sites',
      subpath: null,
      mountpoint: '/opt/drupal/web/sites',
      readonly: false,
    })
    .mountVolume({
      volumeId: 'private',
      subpath: null,
      mountpoint: '/var/lib/farmos',
      readonly: false,
    })
    .mountVolume({
      volumeId: 'keys',
      subpath: null,
      mountpoint: '/opt/drupal/keys',
      readonly: false,
    })
  await sdk.SubContainer.withTemp(
    effects,
    { imageId: 'farmos' },
    mounts,
    'prepare',
    async (sub) => {
      await sub.execFail(
        [
          'chown',
          'www-data:www-data',
          '/opt/drupal/web/sites',
          '/opt/drupal/keys',
          '/var/lib/farmos',
        ],
        { user: 'root' },
      )
      await sub.execFail(
        [
          'install',
          '-d',
          '-m',
          '700',
          '-o',
          'www-data',
          '-g',
          'www-data',
          '/var/lib/farmos/files',
        ],
        { user: 'root' },
      )
    },
  )
  const web = sdk.SubContainer.of(effects, { imageId: 'farmos' }, mounts, 'web')
  return db
    .addDaemon('web', {
      subcontainer: web,
      exec: {
        command: sdk.useEntrypoint(['/bin/bash', '/opt/startos/start-web.sh']),
        user: 'www-data',
        runAsInit: true,
        env: {
          DB_PASSWORD: config.dbPassword,
          ADMIN_PASSWORD: config.adminPassword,
        },
      },
      ready: {
        display: i18n('Web Interface'),
        gracePeriod: 600000,
        fn: () =>
          sdk.healthCheck.runHealthScript(
            [
              'curl',
              '-fsS',
              '--max-time',
              '10',
              '--output',
              '/dev/null',
              'http://127.0.0.1:8080/user/login',
            ],
            web,
            {
              message: () => i18n('The web interface is ready'),
              errorMessage: i18n('The web interface is not ready'),
            },
          ),
      },
      requires: ['postgres'],
    })
    .addDaemon('cron', {
      subcontainer: web,
      exec: {
        command: ['/bin/bash', '/opt/startos/cron.sh'],
        user: 'www-data',
      },
      ready: {
        display: i18n('Scheduled maintenance'),
        fn: () =>
          sdk.healthCheck.runHealthScript(
            ['test', '-f', '/tmp/farmos-cron-ready'],
            web,
            {
              message: () => i18n('The maintenance runner is active.'),
              errorMessage: i18n('Waiting for scheduled maintenance.'),
            },
          ),
      },
      requires: ['web'],
    })
})

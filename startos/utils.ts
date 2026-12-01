import { FileHelper, utils, z } from '@start9labs/start-sdk'
import { sdk } from './sdk'

export const settings = FileHelper.json(
  { base: sdk.volumes.store, subpath: 'settings.json' },
  z.object({ dbPassword: z.string(), adminPassword: z.string().optional() }),
)
export const newPassword = () =>
  utils.getDefaultString({ charset: 'a-z,A-Z,0-9', len: 40 })
export const uiPort = 8080

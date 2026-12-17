import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'farmos',
  title: 'farmOS',
  license: 'GPL-2.0-or-later',
  packageRepo: 'https://github.com/bobodread876/farmos-startos',
  upstreamRepo: 'https://github.com/farmOS/farmOS',
  marketingUrl: 'https://farmos.org',
  donationUrl: 'https://opencollective.com/farmos',
  description: { short, long },
  volumes: ['store', 'database', 'sites', 'private', 'keys'],
  images: {
    farmos: {
      source: {
        dockerTag:
          'farmos/farmos:4.1.0@sha256:99b7cb4aacc6f2171cffb58c9b9f92b5b896a5948b82938473913a72dbe55d45',
      },
      arch: ['x86_64', 'aarch64'],
    },
    postgres: {
      source: {
        dockerTag:
          'postgres:17-bookworm@sha256:1eff563f6c868b9b433566e9f3cf6e5c79fbd3b95bf70ec7277d376cdbfc50d7',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})

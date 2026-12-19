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
          'farmos/farmos:4.1.1@sha256:98b50b7194f21262442e7ac39a945e93361cb3853168ee405a999e4c3698b1fc',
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

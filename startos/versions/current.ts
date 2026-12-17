import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '4.1.0:0',
  releaseNotes: {
    en_US:
      'Update to farmOS 4.1.0 promptly. It fixes a critical Drupal JSON:API issue that could expose restricted data. You can now categorize assets and use Markdown in notes. https://github.com/farmOS/farmOS/blob/4.1.0/CHANGELOG.md',
    es_ES:
      'Actualiza cuanto antes a farmOS 4.1.0. Corrige un fallo crítico de JSON:API de Drupal que podía exponer datos restringidos. Ahora puedes clasificar activos y usar Markdown en las notas. https://github.com/farmOS/farmOS/blob/4.1.0/CHANGELOG.md',
    de_DE:
      'Aktualisiere farmOS zeitnah auf 4.1.0. Das Update behebt eine kritische Sicherheitslücke in Drupals JSON:API, durch die geschützte Daten offengelegt werden konnten. Du kannst jetzt Betriebsmittel kategorisieren und Markdown in Notizen verwenden. https://github.com/farmOS/farmOS/blob/4.1.0/CHANGELOG.md',
    pl_PL:
      'Jak najszybciej zaktualizuj farmOS do wersji 4.1.0. Usunięto krytyczną lukę w module JSON:API Drupala, która mogła ujawnić chronione dane. Możesz teraz przypisywać zasoby do kategorii i używać języka Markdown w notatkach. https://github.com/farmOS/farmOS/blob/4.1.0/CHANGELOG.md',
    fr_FR:
      'Passez rapidement à farmOS 4.1.0. Cette version corrige une faille critique du module JSON:API de Drupal qui pouvait exposer des données protégées. Vous pouvez désormais classer les actifs par catégorie et utiliser Markdown dans les notes. https://github.com/farmOS/farmOS/blob/4.1.0/CHANGELOG.md',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '4.1.1:0',
  releaseNotes: {
    en_US:
      'Includes PHP 8.4.29 security fixes. The official farmOS image now includes the fix for opening completed logs.',
    es_ES:
      'Incluye correcciones de seguridad de PHP 8.4.29. La imagen oficial de farmOS ya incluye la solución para abrir registros completados.',
    de_DE:
      'Enthält die Sicherheitskorrekturen von PHP 8.4.29. Das offizielle farmOS-Image enthält jetzt die Korrektur zum Öffnen abgeschlossener Protokolle.',
    pl_PL:
      'Zawiera poprawki zabezpieczeń PHP 8.4.29. Oficjalny obraz farmOS zawiera już poprawkę otwierania ukończonych wpisów.',
    fr_FR:
      'Inclut les correctifs de sécurité de PHP 8.4.29. L’image officielle de farmOS intègre désormais la correction pour ouvrir les journaux terminés.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

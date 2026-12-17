# Updating farmOS

1. Review the upstream release notes, Drupal database requirements, and any required intermediate upgrades in the [upgrade guide](https://farmos.org/hosting/update/).
2. Verify the tagged farmos/farmos image and PostgreSQL 17 image support linux/amd64 and linux/arm64. Update the farmOS tag and manifest-list digest in Dockerfile and the PostgreSQL pin in startos/manifest/index.ts. When farmOS bundles drupal/log 4.0.3 or later, drop the compatibility patch and checksums from patches/, remove the Dockerfile and switch the farmOS manifest source back to dockerTag. Keep the PostgreSQL major on 17 unless you implement a tested cluster migration.
3. Bump startos/versions/current.ts. Preserve earlier migration nodes when their code supplies a data conversion.
4. Run make x86 and make arm. On an isolated StartOS instance, upgrade an existing mapped field, asset, harvest and photo, then restore the StartOS backup onto a fresh server and verify data, identities, access rights and private files. Open the completed harvest in the browser as well as through JSON:API. The API alone does not exercise the log state actions.

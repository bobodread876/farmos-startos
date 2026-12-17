# Keep the official farmOS runtime and the security release of Drupal core.
FROM farmos/farmos:4.1.0@sha256:99b7cb4aacc6f2171cffb58c9b9f92b5b896a5948b82938473913a72dbe55d45

# Backport only the two upstream runtime changes in Drupal Log 4.0.3.
# The original 4.0.2 throws a TypeError when opening a completed log.
USER root
RUN --mount=type=bind,source=patches,target=/tmp/patches \
    cd /opt/drupal/web/modules/log && \
    patch -p1 --batch --forward --fuzz=0 < /tmp/patches/log-4.0.3.patch && \
    sha256sum -c /tmp/patches/log-4.0.3.sha256
USER www-data

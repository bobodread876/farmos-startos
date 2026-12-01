#!/bin/bash
set -euo pipefail

cd /opt/drupal
state=/var/lib/farmos
site=web/sites/default
drush=/opt/drupal/vendor/bin/drush
db_url="pgsql://farm:${DB_PASSWORD}@127.0.0.1:5432/farm"
tables=$(PGPASSWORD="$DB_PASSWORD" psql -h 127.0.0.1 -U farm farm -Atq -c "SELECT count(*) FROM pg_tables WHERE schemaname='public'")

if [ "$tables" = 0 ]; then
    if [ -f "$state/installed-version" ]; then
        echo 'Existing site files have no corresponding database; restore the complete StartOS backup.' >&2
        exit 1
    fi
    "$drush" site:install farm --yes --db-url="$db_url" --site-name='farmOS' --account-name=admin --account-pass="$ADMIN_PASSWORD"
fi

if [ ! -f "$site/settings.php" ]; then
    echo 'The database exists but its site settings are missing.' >&2
    exit 1
fi
if ! grep -Fq 'require "/opt/startos/settings.php";' "$site/settings.php"; then
    chmod u+w "$site/settings.php"
    printf '\nrequire "/opt/startos/settings.php";\n' >> "$site/settings.php"
    chmod 440 "$site/settings.php"
fi

version=$(php -r 'require "vendor/autoload.php"; echo Composer\InstalledVersions::getPrettyVersion("farmos/farmos");')
if [ "$(cat "$state/installed-version" 2>/dev/null || true)" != "$version" ]; then
    "$drush" updatedb --yes
    "$drush" cache:rebuild
    printf '%s\n' "$version" > "$state/version.new"
    mv "$state/version.new" "$state/installed-version"
fi

credential=$(printf '%s' "$ADMIN_PASSWORD" | sha256sum | cut -d' ' -f1)
if [ "$(cat "$state/credential" 2>/dev/null || true)" != "$credential" ]; then
    "$drush" php:eval '$u=\Drupal\user\Entity\User::load(1); $u->setUsername("admin"); $u->setPassword(getenv("ADMIN_PASSWORD")); $u->save();'
    (umask 077; printf '%s\n' "$credential" > "$state/credential.new")
    mv "$state/credential.new" "$state/credential"
fi
unset ADMIN_PASSWORD DB_PASSWORD db_url credential
# StartOS drops privileged port capabilities. Reuse the upstream vhost on 8080.
sed 's/<VirtualHost \*:80>/<VirtualHost *:8080>/' /etc/apache2/sites-enabled/000-default.conf > /tmp/farmos-vhost.conf
sed -e 's!^Include ports.conf$!Listen 8080!' \
    -e 's!^IncludeOptional sites-enabled/\*.conf$!Include /tmp/farmos-vhost.conf!' \
    /etc/apache2/apache2.conf > /tmp/farmos-apache.conf
exec apache2-foreground -d /etc/apache2 -f /tmp/farmos-apache.conf

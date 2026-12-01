#!/bin/bash
set -eu
cd /opt/drupal
touch /tmp/farmos-cron-ready
while true; do
    /opt/drupal/vendor/bin/drush cron
    sleep 86400
done

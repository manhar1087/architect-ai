#!/usr/bin/env bash
# scripts/bootstrap.sh
# Bootstraps the environment configuration for Architect AI Foundation phase.

set -e

# Change to the root of the project
cd "$(dirname "$0")/.."

echo "Bootstrapping environment configuration..."

# 1. Initialize .env file if it doesn't exist
if [ ! -f "configuration/.env" ]; then
    echo "Creating configuration/.env from template..."
    cp configuration/.env.example configuration/.env
    echo "Done. Remember to update configuration/.env with real secrets before production deployment."
else
    echo "configuration/.env already exists. Skipping copy."
fi

# 2. Validate essential JSON configuration files exist
MISSING_CONFIG=false
for config_file in "configuration/default.json" "configuration/development.json" "configuration/production.json"; do
    if [ ! -f "$config_file" ]; then
        echo "Error: Required configuration file $config_file is missing."
        MISSING_CONFIG=true
    fi
done

if [ "$MISSING_CONFIG" = true ]; then
    echo "Bootstrap failed due to missing configuration files."
    exit 1
fi

echo "Environment configuration bootstrap complete."
exit 0
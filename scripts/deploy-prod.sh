#!/bin/bash
# Production deployment for server-hosted Jenkins setup.
# Expected flow: install dependencies -> build app -> restart/start pm2 process.

set -euo pipefail

# Verify required environment variables before using them
required_vars=("BUILD_NUMBER" "GIT_COMMIT" "GIT_BRANCH")
for var in "${required_vars[@]}"; do
    if [[ -z "${!var:-}" ]]; then
        echo "ERROR: Required variable \$${var} is not set"
        exit 1
    fi
done

readonly DEPLOYMENT_LOG="/tmp/chakra-deploy-${BUILD_NUMBER}.log"

echo "=========================================="
echo "Chakra-Frontend Production Deployment"
echo "=========================================="
echo "Build #: ${BUILD_NUMBER}"
echo "Commit: ${GIT_COMMIT:0:8}"
echo "Branch: ${GIT_BRANCH}"
echo "Time: $(date -u +'%Y-%m-%d %H:%M:%S UTC')"
echo "" | tee -a "${DEPLOYMENT_LOG}"

echo "Step 1: Verifying environment..." | tee -a "${DEPLOYMENT_LOG}"
echo "✓ Environment variables verified" | tee -a "${DEPLOYMENT_LOG}"

# Verify expected project files
echo "" | tee -a "${DEPLOYMENT_LOG}"
echo "Step 2: Verifying project files..." | tee -a "${DEPLOYMENT_LOG}"
if [[ ! -f "package.json" ]]; then
    echo "ERROR: package.json not found" | tee -a "${DEPLOYMENT_LOG}"
    exit 1
fi
echo "✓ package.json verified" | tee -a "${DEPLOYMENT_LOG}"

# Verify pm2 is installed on server
if ! command -v pm2 >/dev/null 2>&1; then
    echo "ERROR: pm2 is not installed or not available in PATH" | tee -a "${DEPLOYMENT_LOG}"
    exit 1
fi
echo "✓ pm2 command found" | tee -a "${DEPLOYMENT_LOG}"

# Install dependencies and build
echo "" | tee -a "${DEPLOYMENT_LOG}"
echo "Step 3: Installing dependencies..." | tee -a "${DEPLOYMENT_LOG}"
yarn install --frozen-lockfile 2>&1 | tee -a "${DEPLOYMENT_LOG}"

echo "" | tee -a "${DEPLOYMENT_LOG}"
echo "Step 4: Building Next.js app..." | tee -a "${DEPLOYMENT_LOG}"
yarn build 2>&1 | tee -a "${DEPLOYMENT_LOG}"

if [[ ! -d ".next" ]]; then
    echo "ERROR: Build artifact .next/ not found after build" | tee -a "${DEPLOYMENT_LOG}"
    exit 1
fi

echo "" | tee -a "${DEPLOYMENT_LOG}"
echo "Step 5: Restarting frontend process..." | tee -a "${DEPLOYMENT_LOG}"
pm2 describe chakra-frontend >/dev/null 2>&1 && \
pm2 restart chakra-frontend 2>&1 | tee -a "${DEPLOYMENT_LOG}" || \
pm2 start yarn --name "chakra-frontend" -- start 2>&1 | tee -a "${DEPLOYMENT_LOG}"

echo "" | tee -a "${DEPLOYMENT_LOG}"
echo "Step 6: Saving pm2 process list..." | tee -a "${DEPLOYMENT_LOG}"
pm2 save 2>&1 | tee -a "${DEPLOYMENT_LOG}"

# Summary
echo "" | tee -a "${DEPLOYMENT_LOG}"
echo "=========================================="
echo "Deployment Steps Completed"
echo "=========================================="
echo "Dependencies installed ✓" | tee -a "${DEPLOYMENT_LOG}"
echo "Build generated (.next) ✓" | tee -a "${DEPLOYMENT_LOG}"
echo "PM2 process restarted/started ✓" | tee -a "${DEPLOYMENT_LOG}"
echo "Production deployment complete ✓" | tee -a "${DEPLOYMENT_LOG}"
echo "" | tee -a "${DEPLOYMENT_LOG}"
echo "Log file: ${DEPLOYMENT_LOG}" | tee -a "${DEPLOYMENT_LOG}"

exit 0

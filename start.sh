#!/bin/bash

# GravityReal Unified Dev Server Launcher

echo "=========================================================="
echo "   GravityReal System Environment Orchestrator"
echo "=========================================================="

# Exit immediately if directory navigation fails
set -e

# Capture directory path of this script
ROOT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" &> /dev/null && pwd )"

# Self-healing PATH resolution for Node/NPM (NVM versions, Homebrew, standard paths)
if ! command -v npm &> /dev/null; then
    echo "   'npm' command not found in default shell. Resolving active Node environments..."
    
    # 1. Check NVM installations
    if [ -d "$HOME/.nvm/versions/node" ]; then
        LATEST_NVM_BIN=$(find "$HOME/.nvm/versions/node" -maxdepth 2 -type d -name "bin" | sort -V | tail -n 1)
        if [ ! -z "$LATEST_NVM_BIN" ]; then
            export PATH="$LATEST_NVM_BIN:$PATH"
            echo "   [Success] Loaded Node from NVM: $LATEST_NVM_BIN"
        fi
    fi
    
    # 2. Check Homebrew or standard /usr/local/bin if still not found
    if ! command -v npm &> /dev/null; then
        if [ -d "/opt/homebrew/bin" ]; then
            export PATH="/opt/homebrew/bin:$PATH"
        elif [ -d "/usr/local/bin" ]; then
            export PATH="/usr/local/bin:$PATH"
        fi
    fi
fi

# Assert check
if ! command -v npm &> /dev/null; then
    echo "   [Error] 'npm' could not be resolved. Please install Node.js (v18+) to launch."
    exit 1
fi

# Cleanup function to kill background processes on terminal exit/interrupt
cleanup() {
    echo ""
    echo "Stopping GravityReal services..."
    if [ ! -z "$API_PID" ]; then
        kill $API_PID 2>/dev/null || true
    fi
    if [ ! -z "$FRONTEND_PID" ]; then
        kill $FRONTEND_PID 2>/dev/null || true
    fi
    echo "GravityReal services halted successfully."
    exit 0
}

# Trap Ctrl+C (SIGINT) and terminal termination (SIGTERM)
trap cleanup SIGINT SIGTERM

echo "-> Initializing Compliant Express API (Port 3001)..."
cd "$ROOT_DIR/api"
npm run dev &
API_PID=$!

# Give the backend API a brief moment to initialize database connections
sleep 1.5

echo "-> Initializing Next.js Frontend Dashboard (Port 3000)..."
cd "$ROOT_DIR/frontend"
npm run dev &
FRONTEND_PID=$!

echo ""
echo "GravityReal platform is active!"
echo "- Backend API running on PID: $API_PID (http://localhost:3001)"
echo "- Frontend Dev running on PID: $FRONTEND_PID (http://localhost:3000)"
echo "=========================================================="
echo "Press [Ctrl + C] to terminate all active servers cleanly."
echo "=========================================================="

# Wait for background jobs to finish to keep script alive and responsive to interrupts
wait

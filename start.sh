#!/bin/bash

# Setup colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}Starting TeamHub Project Setup...${NC}"

# Check for MySQL
if ! command -v mysql &> /dev/null
then
    echo -e "${BLUE}Note: Make sure MySQL is running and you have configured the DATABASE_URL in api/.env${NC}"
fi

# Function to run API
run_api() {
    echo -e "${GREEN}Starting API Server...${NC}"
    cd api && npm run dev
}

# Function to run Client
run_client() {
    echo -e "${GREEN}Starting Client App...${NC}"
    cd client && npm run dev
}

# Run both in background or separate tabs?
# For now, let's just provide instructions.
echo -e "To start the project:"
echo -e "1. ${BLUE}cd api && npm run dev${NC} (Backend port 5000)"
echo -e "2. ${BLUE}cd client && npm run dev${NC} (Frontend port 5173)"

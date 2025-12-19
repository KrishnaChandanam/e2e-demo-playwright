# Use official Playwright Docker image (includes all dependencies)
FROM mcr.microsoft.com/playwright:v1.57.0-jammy

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install Node dependencies
RUN npm ci

# Copy test files
COPY sauce-demo.spec.ts ./
COPY playwright.config.ts ./

# Create directory for test results
RUN mkdir -p /app/test-results

# Run tests
CMD ["npx", "playwright", "test", "sauce-demo.spec.ts"]

# Sauce Demo E2E Test Suite

Complete Playwright test automation for the Sauce Demo e-commerce application. 14 automated tests covering login, product selection, checkout, and purchase completion.

---

## Quick Start

### Installation
```bash
npm init -y
npm install -D @playwright/test
npx playwright install
```

### Run Tests
```bash
# Headless mode
npx playwright test sauce-demo.spec.ts

# With visible browser (recommended)
npx playwright test sauce-demo.spec.ts --headed

# Specific test
npx playwright test sauce-demo.spec.ts -g "Step 1"
```

### Docker Setup
```bash
# Run tests in Docker container
docker-compose up

# Or manually build and run
docker build -t saucelab-tests:latest .
docker run -v $(pwd)/test-results:/app/test-results saucelab-tests:latest
```

### Jenkins Integration

**Prerequisites:**
- Jenkins installed and running
- Docker installed and accessible to Jenkins agent
  - On macOS: Install [Docker Desktop](https://docs.docker.com/desktop/install/mac-install/) and start it
  - Verify with: `docker --version`
- Jenkins user has Docker permissions (add to docker group if needed)

**Setup:**
- Configure a new **Pipeline** job in Jenkins
- Point to repo with the `Jenkinsfile`
- Pipeline automatically:
  - Builds Docker image
  - Runs tests in container
  - Publishes JUnit & HTML reports
  - Cleans up resources

**Build Parameters:**
- `DOCKER_REGISTRY` - Docker registry (default: `docker.io`)
- `IMAGE_NAME` - Image name (default: `saucelab-tests`)
- `IMAGE_TAG` - Image tag (default: `latest`)

---

## Test Coverage

**14 Automated Tests:**
- ✅ Steps 1-9: Complete purchase flow (standard_user)  
- ✅ Bonus Tests: 5 different user types

### What's Tested
✓ Login (valid/invalid credentials)
✓ Products (6 items with prices)
✓ Shopping Cart (add/remove, badge updates)
✓ Checkout (form validation, order summary)
✓ Purchase (confirmation, logout)

---

## Test Users

| Username | Password | Status |
|----------|----------|--------|
| standard_user | secret_sauce | ✅ Works |
| locked_out_user | secret_sauce | ❌ Locked |
| problem_user | secret_sauce | ⚠️ Visual issues |
| performance_glitch_user | secret_sauce | ⚠️ Slow |
| error_user | secret_sauce | ⚠️ Shows errors |
| visual_user | secret_sauce | ⚠️ UI differences |

---

## Test Results

**Status:** ✅ All 14 tests passing (34.7s total)

1. Load login page - 514ms
2. Login with credentials - 2.7s
3. Verify products - 646ms
4. Add to cart - 3.7s
5. Navigate to cart - 2.8s
6. Checkout form - 4.2s
7. Enter info - 2.9s
8. Complete purchase - 3.0s
9. Logout - 3.7s
10-14. Other users - 600ms-6.0s

---

## Key Features

✨ **Observable** - 2-3 second pauses between steps
✨ **Real Flow** - Tests $39.98 + $3.20 tax = $43.18
✨ **Multiple Users** - Edge cases and scenarios
✨ **TypeScript** - Full type safety
✨ **Fast** - All tests in under 35 seconds

---

## Performance

| Metric | Manual | Automated |
|--------|--------|-----------|
| Time | 15-20 min | 34.7s |
| Consistency | Manual | 100% |
| Regression | Tedious | Single command |
| Browsers | 1 | 3 |

---

**Status:** ✅ Production Ready  
[Playwright Docs](https://playwright.dev) | [Sauce Demo](https://www.saucedemo.com)

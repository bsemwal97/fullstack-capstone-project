# GiftLink

A community gift-sharing full-stack application. Browse available gifts, filter by category and condition, view item details, create an account, and update your profile.

## Run locally

Use Node.js 22 and MongoDB 7. Install dependencies in giftlink-backend, giftlink-frontend, and sentiment. In a development terminal set MONGO_URL (defaults to mongodb://127.0.0.1:27017) and JWT_SECRET to a long random secret. Run the import utility from the repository root:

    node giftlink-backend/util/import-mongo/index.js

Start the backend with npm start in giftlink-backend, then start the frontend with npm start in giftlink-frontend. The development frontend proxies API requests to port 3060. Start the sentiment service separately with npm start in sentiment.

## Container deployment

Set JWT_SECRET to a strong random value and run docker compose up --build. Open http://localhost:3060. The application image contains the Express API and compiled React frontend, which share one public origin. Download giftlink-deployable-image from a successful Actions run, unzip it, and load it with docker load -i giftlink-image.tar.gz, or build from the Dockerfile. For a public deployment, supply an external MongoDB connection URI through MONGO_URL, set JWT_SECRET and SEED_GIFTS=true, and deploy the image to a container hosting platform with port 3060 (or PORT).

## Submission evidence

The GitHub Actions workflow uses a fresh MongoDB service, imports all 16 gifts, runs real API requests, tests sentiment, builds the frontend and starts the built container against MongoDB, smoke-tests the live API, and publishes a deployable Docker image archive as a workflow artifact. Download the capstone-submission-evidence artifact from a successful run for inserted_items, mainpage, register, login, item_detail and search_item. The login token is intentionally redacted in the evidence file. The deployment screenshot must be captured from the actual publicly deployed application.

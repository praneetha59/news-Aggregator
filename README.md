# News Aggregator Performance Optimization

This project demonstrates the process of identifying and fixing performance bottlenecks in a React application. It compares a deliberately slow, unoptimized implementation against a fully refactored, high-performance version.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- Docker and Docker Compose

### Running Locally (Development)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

### Running with Docker (Production Build)

1. **Copy the environment file:**
   ```bash
   cp .env.example .env
   ```

2. **Build and start the application:**
   ```bash
   docker-compose up -d --build
   ```

3. **Access the application:**
   Open `http://localhost:3800` (or the port specified in your `.env` file) in your browser.

## Project Structure
- `slow-version` branch: Contains the initial, unoptimized code with anti-patterns.
- `main` branch: Contains the final, optimized code.
- `PERFORMANCE.md`: Documents the performance audit and optimization process.

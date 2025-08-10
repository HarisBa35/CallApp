# OLX.ba Search (Frontend + Proxy)

This project provides a minimal HTML page that uses AJAX to search OLX.ba via a small Express proxy, which handles authentication and avoids CORS issues.

## Quick start

1. Copy `.env.example` to `.env` and set your values:
   - `OLX_API_TOKEN` is required
   - Adjust `OLX_API_URL` and `OLX_API_SEARCH_PATH` to match the official OLX.ba API
   
2. Install dependencies and start the server:

```bash
npm install
npm start
```

3. Open `http://localhost:3000` in your browser. Use the search form to query listings.

## Notes
- This project forwards all query parameters from the form directly to the configured OLX API endpoint.
- Review the official OLX.ba API documentation for the correct search endpoint and filter parameter names.
- Do not expose your API token in client-side code.
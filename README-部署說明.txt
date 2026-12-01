# Broker Voyage Calculator — Web Beta

## Deploy (Netlify)
1. Sign in to Netlify: https://app.netlify.com/
2. Create a new site by deploying this folder/repository. The folder must contain `index.html` and `netlify/functions/cpc-prices.js`.
3. Easiest repeatable method: upload this ZIP to a GitHub repository, then in Netlify choose **Add new site → Import an existing project**, connect the repository, and deploy.
4. Netlify will provide a public HTTPS URL. Share that URL with colleagues.

## Included
- Vessel database is embedded in `index.html` for first-time use.
- Each colleague's edits are saved in that colleague's own browser (localStorage); edits do not sync to other colleagues.
- JSON import/export is retained. Legacy vessel rows with one fuel-consumption field are migrated as LSMF-180 consumption with MGO set to 0. Please verify those older profiles against source records.
- CPC marine fuel retrieval uses a Netlify Function proxy to avoid browser CORS restrictions. If CPC changes its endpoint/schema or blocks server requests, manual price entry and the official CPC link remain available.

## Important
This is a static beta tool, not a central shared database or authenticated company system. Anyone with the URL can open it. Do not enter confidential commercial information until access control is added.

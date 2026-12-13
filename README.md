# Johannesburg Infrastructure Maintenance Dashboard

A group project for DSS370S at Cape Peninsula University of Technology (CPUT). The project explores how a document database can support the monitoring of infrastructure faults, maintenance requests and asset conditions across Johannesburg. It is an academic prototype, not an official municipal system.

## Features

- Request summary by status, suburb and reported asset condition
- Filterable maintenance request table with individual record details
- Before-and-after image layout (photos still to be added)
- Illustrative worker and department directory
- Demo request data when the local API is unavailable

## Stack

JavaScript, HTML, CSS, Chart.js, Node.js and MongoDB Atlas.

## Run locally

1. Install Node.js and clone or download the repository.
2. Open a terminal in the project folder and run `npm install`.
3. Copy `.env.example` to `.env` and fill in your own Atlas connection URI. Allow your current IP address in Atlas and use an authorised database account.
4. Run `node server.js` and open `http://localhost:3000`.

The frontend expects an array of maintenance records from `GET /api/requests`. The original project uses the `Johannesburg_Infrastructure_DB` database. Its collections include `assets`, `departments`, `locations`, `maintenance_requests`, `work_orders` and `workers`.

The dashboard labels its source as API connected or demo data. Its worker directory is illustrative, not a live staff directory. Charts summarise the displayed request records, not the entire asset inventory. Photos are currently placeholders; use approved images before publishing actual repair evidence.

## Project status

Prototype. Further work includes verified maintenance photographs, connecting the worker directory to the database, and reviewing access controls before any public deployment.

## Contributors

Developed as a group academic project. Add contributor names and individual responsibilities with the group's permission.

## Security

Do not commit `.env`, connection passwords, or private data. Review server routes and sample data before making the repository public. GitHub Pages alone cannot run the Node.js backend.

## Backend demonstrations

The API includes read-only routes for requests, assets, workers, summary counts, a pending-request cursor and status/condition label functions. The server binds to the local computer only. The status update route, audit change stream and nightly automatic closure job are preserved for coursework demonstrations but are disabled by default. Enable the respective flags in `.env` only with an authorised disposable test database. The nightly job closes pending records older than 30 days; its rules should be reviewed before any real-world use. No authentication is implemented for public deployment.

On Windows, in Command Prompt opened in this folder, run `copy .env.example .env`, then `notepad .env` to edit your own connection string. Do not share that file.


# Johannesburg Infrastructure Maintenance System

## About the Project

This project was initially developed as part of our Database Systems 3 (DSS370S) group assignment at the Cape Peninsula University of Technology (CPUT).

The aim was to explore how different database technologies could be used to manage infrastructure maintenance in Johannesburg, including faulty street lights, damaged roads, leaking water pipes and drainage systems.

The group project involved MySQL, MongoDB and Neo4j. I was responsible for the MongoDB implementation.

After the assignment, I decided to continue working on my part of the project by connecting the database to a web application. This allowed me to visualise the maintenance records instead of only viewing them through MongoDB Atlas.

## Project Features

- Maintenance request dashboard
- Request filtering by status
- Infrastructure condition and risk monitoring
- Maintenance statistics and interactive charts
- Before-and-after maintenance images
- Demonstration worker and department directory
- Database connection through a REST API
- MongoDB cursor and function demonstrations

## Technologies Used

- MongoDB Atlas
- Node.js
- Express.js
- JavaScript
- HTML and CSS
- Chart.js
- Node-cron
- GitHub

## Database Structure

The database is named `Johannesburg_Infrastructure_DB` and consists of six main collections:

| Collection | Description |
|---|---|
| assets | Infrastructure assets and their conditions |
| departments | Maintenance departments |
| locations | Suburbs and wards |
| maintenance_requests | Reported faults and maintenance records |
| work_orders | Assigned maintenance tasks |
| workers | Maintenance personnel |

MongoDB was used because of its flexible document structure, which allows maintenance records to contain different types of information depending on the infrastructure involved.

## System Architecture

The frontend communicates with the Node.js server through API endpoints. The server retrieves maintenance data from MongoDB Atlas and returns it to the frontend for display and visualisation.

Browser → Node.js / Express → MongoDB Atlas

## API Endpoints

| Endpoint | Description |
|---|---|
| /api/requests | Retrieve maintenance requests |
| /api/assets | Retrieve infrastructure assets |
| /api/workers | Retrieve worker records |
| /api/stats | Retrieve maintenance statistics |
| /api/cursor-demo | Demonstrate cursor operations |

## Running the Project Locally

1. Install Node.js.
2. Clone or download this repository.
3. Open a terminal inside the project folder.
4. Install the required dependencies using:

       npm install

5. Create a `.env` file and configure your own MongoDB Atlas connection:

       ATLAS_URI=your_mongodb_connection_string
       PORT=3000
       ENABLE_WRITE_DEMO=false
       ENABLE_AUDIT_DEMO=false
       ENABLE_AUTO_CLOSE_DEMO=false

6. Configure your database user and IP access in MongoDB Atlas.
7. Start the server:

       node server.js

8. Open the following address in your browser:

       http://localhost:3000

A compatible MongoDB database with the required collections and records is needed to display connected database data.

## What I Learned

Working on this project helped me gain practical experience with NoSQL databases, document-based data modelling and connecting a cloud database to a web application.

I also gained experience in working with REST APIs, handling database connection errors, managing environment variables, resolving dependency vulnerabilities and presenting database records through interactive visualisations.

## Future Improvements

- Add user authentication.
- Allow users to submit maintenance requests.
- Introduce an interactive map showing infrastructure locations.
- Connect the worker and department directory directly to the database.
- Improve the maintenance reporting functionality.
- Deploy the application online.

## Acknowledgements

The original assignment was a collaborative group project completed at CPUT. This repository focuses on my MongoDB implementation and the work I continued after the assignment.

## Note

This project was developed for academic and portfolio purposes. It is not an official City of Johannesburg system. The maintenance records are project data, and the photographs are used for illustration.

Database credentials are not included in this repository.

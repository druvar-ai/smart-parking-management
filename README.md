# Smart Parking Management System

A DBMS-based web application for managing vehicle parking slot allocation and storing owner, vehicle, and slot assignment records in a MySQL database.

## Features

- **Owner Registration:** Captures owner name and phone number.
- **Vehicle Registration:** Records vehicle number and vehicle type linked to the owner.
- **Parking Slot Allocation:** Assigns a parking slot (e.g., alphabetic row + numeric column such as `A1`) with a `UNIQUE` database constraint to prevent double-booking occupied slots.
- **Relational MySQL Storage:** Normalizes data across `owners`, `vehicles`, and `parking` tables using foreign keys.

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (`fetch` API)
- **Backend:** Node.js, Express (`^5.2.1`), CORS (`^2.8.6`)
- **Database:** MySQL (`mysql2` `^3.22.3`)

## Project Structure

```text
smart-parking/
├── index.html          # Frontend form for owner, vehicle, and parking details
├── style.css           # Frontend styling
├── script.js           # Client-side form handling and API requests
├── server.js           # Express server and MySQL REST API endpoints
├── SQL(SP).sql         # MySQL database and table schema initialization script
├── display.sql         # Helper SQL script to view stored records
├── package.json        # Node.js project manifest and dependencies
├── package-lock.json   # Locked npm dependency versions
├── .env.example        # Environment variable template for server/DB config
└── .gitignore          # Git ignore rules
```

## Database Schema

Running `SQL(SP).sql` creates the `smart_parking` database with three tables:

1. **`owners`** — `owner_id` (PK), `name`, `phone`
2. **`vehicles`** — `vehicle_id` (PK), `owner_id` (FK → `owners.owner_id`), `vehicle_number`, `vehicle_type`
3. **`parking`** — `parking_id` (PK), `vehicle_id` (FK → `vehicles.vehicle_id`), `slot_number` (`UNIQUE`)

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended) and `npm`
- [MySQL Server](https://dev.mysql.com/downloads/) (and MySQL CLI or MySQL Workbench)

## Setup & Installation

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd smart-parking
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Initialize the MySQL Database

Run `SQL(SP).sql` in MySQL Workbench or from the command line:

```bash
mysql -u root -p < "SQL(SP).sql"
```

> **Note:** `SQL(SP).sql` starts with `DROP DATABASE IF EXISTS smart_parking;`, so it will recreate a clean `smart_parking` database.

### 4. Configure Database Connection

Update the MySQL connection settings (`host`, `user`, `password`, `database`) in `server.js` to match your local MySQL credentials:

```js
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "your_mysql_password",
    database: "smart_parking"
});
```

*(An `.env.example` file is also included as a template if you choose to load credentials via environment variables such as `dotenv`.)*

### 5. Start the Backend Server

```bash
npm start
```

The server will start on `http://localhost:3000` and log `MySQL Connected` once connected to the database.

### 6. Launch the Frontend

Open `index.html` directly in your browser (or serve it with a local static server such as VS Code Live Server).

Fill in the **Owner Details**, **Vehicle Details**, and **Parking Details** (slot number) and click **Submit**.

## Viewing Stored Records

You can inspect all saved records by running `display.sql` in MySQL:

```bash
mysql -u root -p < display.sql
```

## API Endpoints

| Method | Endpoint | Request Body | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/addOwner` | `{ "name", "phone" }` | Inserts a new owner and returns `{ "ownerId" }` |
| `POST` | `/addVehicle` | `{ "owner_id", "vehicle_number", "vehicle_type" }` | Inserts a new vehicle and returns `{ "vehicleId" }` |
| `POST` | `/addParking` | `{ "vehicle_id", "slot_number" }` | Assigns a parking slot; returns `400` if slot is already occupied |

## License

ISC

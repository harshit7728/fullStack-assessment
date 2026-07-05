# 🚀 Real-Time Trade Dashboard - Backend

A FastAPI backend that provides REST APIs and WebSocket support for a real-time trading dashboard.

## Features

- FastAPI REST API
- WebSocket for live trade updates
- PostgreSQL Database
- SQLAlchemy ORM
- Pydantic Validation
- Real-time Broadcasting
- Docker Support
- Automatic API Documentation
- CORS Enabled

---

## Tech Stack

- Python 3.11+
- FastAPI
- SQLAlchemy
- PostgreSQL
- Uvicorn
- WebSockets
- Docker

---

## Project Structure

```
backend/
│
├── 
│── database.py
│── models.py
│── schemas.py
│── main.py
│
├── requirements.txt
├── Dockerfile
├── .env
└── README.md
```

---

## Installation

Clone the repository

```bash
git clone <repository-url>

cd backend
```

Create Virtual Environment

```bash
python -m venv venv
```

Linux/Mac

```bash
source venv/bin/activate
```

Windows

```bash
venv\Scripts\activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

---

## Environment Variables

Create a `.env`

```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/trading_db

HOST=0.0.0.0

PORT=8000
```

---

## Run Development Server

```bash
uvicorn app.main:app --reload
```

Application

```
http://localhost:8000
```

Swagger

```
http://localhost:8000/docs
```

Redoc

```
http://localhost:8000/redoc
```

---

## WebSocket

Connect

```
ws://localhost:8000/ws
```

Example Response

```json
{
    "type": "new_trade",
    "trade": {
        "id": 1,
        "symbol": "AAPL",
        "price": 187.30,
        "quantity": 20,
        "side": "BUY"
    }
}
```

---

## API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /trades | Get all trades |
| POST | /webhook | Create trade |
| GET | /stats | Dashboard statistics |
| WS | /ws | Live updates |

---

## Docker

Build

```bash
docker build -t trading-backend .
```

Run

```bash
docker run -p 8000:8000 trading-backend
```

---


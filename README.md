# AI Robotics Learning Platform - MVP

This repository contains the Minimum Viable Product (MVP) for the **AI Robotics Learning Platform** – an educational robotics ecosystem for teaching Python, AI, and Computer Vision through physical agents.

## Project Structure

This MVP demonstrates a modular software architecture consisting of:
- `sdk/` - A Python SDK (`robot.py`) for simplified hardware interaction.
- `vision/` - A Computer Vision module (`detector.py`) for AI object detection (e.g. YOLO/OpenCV abstractions).
- `api/` - A FastAPI backend (`main.py`) providing remote control endpoints.

```text
.
├── api/
│   └── main.py          # FastAPI server
├── sdk/
│   └── robot.py         # Mock Python SDK for the physical robot
├── vision/
│   └── detector.py      # OpenCV / Object detection logic mock
├── requirements.txt
└── README.md
```

## Getting Started

### 1. Install Dependencies
Make sure you have Python 3.9+ installed. Then install the required libraries:
```bash
pip install -r requirements.txt
```

### 2. Run the API Server
Start the local FastAPI server using Uvicorn:
```bash
uvicorn api.main:app --reload
```
The server will start on `http://127.0.0.1:8000`.

### 3. Test the API Endpoints
You can open the Swagger UI documentation in your browser at:
`http://127.0.0.1:8000/docs`

Or interact with the API via terminal:

**Move the robot forward:**
```bash
curl -X POST "http://127.0.0.1:8000/api/robot/forward" -H "Content-Type: application/json" -d '{"speed": 50}'
```

**Stop the robot:**
```bash
curl -X POST "http://127.0.0.1:8000/api/robot/stop"
```

**Simulate AI Object Detection (Stop sign -> stops the robot automatically):**
```bash
curl -X POST "http://127.0.0.1:8000/api/vision/check_stop"
```

## Technologies Used
- **Python 3** - Core language
- **FastAPI** - Web API & Remote Control
- **OpenCV (cv2)** - Computer Vision & Image Processing

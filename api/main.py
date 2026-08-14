from fastapi import FastAPI
from pydantic import BaseModel
import sys
import os

# Add parent directory to path to import SDK
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from sdk.robot import Robot
from vision.detector import ObjectDetector

app = FastAPI(title="AI Robotics Learning Platform API", version="1.0.0")

robot = Robot()
vision = ObjectDetector()

class SpeedModel(BaseModel):
    speed: int

@app.get("/")
def read_root():
    return {"message": "Welcome to AI Robotics API"}

@app.post("/api/robot/forward")
def move_forward(data: SpeedModel):
    robot.forward(speed=data.speed)
    return {"status": "success", "action": "forward", "speed": data.speed}

@app.post("/api/robot/stop")
def stop_robot():
    robot.stop()
    return {"status": "success", "action": "stop"}

@app.get("/api/robot/status")
def get_status():
    return robot.get_status()

@app.post("/api/vision/check_stop")
def check_stop_sign():
    detected = vision.detect_stop_sign()
    if detected:
        robot.stop()
        return {"status": "success", "action": "robot_stopped", "reason": "stop_sign_detected"}
    return {"status": "success", "action": "none", "reason": "no_stop_sign"}

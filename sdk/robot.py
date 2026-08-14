import time
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("RobotSDK")

class Robot:
    def __init__(self):
        logger.info("Initializing AI Robot platform...")
        self.is_moving = False
        self.current_speed = 0

    def forward(self, speed=50):
        self.is_moving = True
        self.current_speed = speed
        logger.info(f"Robot moving forward at speed: {speed}")

    def stop(self):
        self.is_moving = False
        self.current_speed = 0
        logger.info("Robot stopped.")

    def turn_left(self):
        logger.info("Robot turning left.")

    def turn_right(self):
        logger.info("Robot turning right.")
        
    def get_status(self):
        return {
            "is_moving": self.is_moving,
            "current_speed": self.current_speed,
            "status": "active"
        }

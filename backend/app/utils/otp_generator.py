import random

def generate_otp() -> int:
    """Generate a 4-digit OTP"""
    return random.randint(1000, 9999)

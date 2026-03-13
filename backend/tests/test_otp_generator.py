import pytest
from app.utils.otp_generator import generate_otp

def test_generate_otp_format():
    """Test OTP generation returns 4-digit number"""
    otp = generate_otp()
    assert isinstance(otp, int)
    assert 1000 <= otp <= 9999

def test_generate_otp_uniqueness():
    """Test OTP generation produces different values"""
    otps = [generate_otp() for _ in range(100)]
    # At least some should be different (very high probability)
    assert len(set(otps)) > 1

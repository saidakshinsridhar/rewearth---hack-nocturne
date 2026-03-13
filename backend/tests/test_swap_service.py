import pytest
from app.services.swap_service import validate_status_transition
from app.models import SwapStatus

def test_valid_transitions():
    """Test valid status transitions"""
    assert validate_status_transition(SwapStatus.NEGOTIATING, SwapStatus.AGREED) == True
    assert validate_status_transition(SwapStatus.AGREED, SwapStatus.SCHEDULED) == True
    assert validate_status_transition(SwapStatus.SCHEDULED, SwapStatus.PENDING_CONFIRMATION) == True
    assert validate_status_transition(SwapStatus.PENDING_CONFIRMATION, SwapStatus.COMPLETED) == True

def test_invalid_transitions():
    """Test invalid status transitions"""
    assert validate_status_transition(SwapStatus.NEGOTIATING, SwapStatus.COMPLETED) == False
    assert validate_status_transition(SwapStatus.AGREED, SwapStatus.PENDING_CONFIRMATION) == False
    assert validate_status_transition(SwapStatus.COMPLETED, SwapStatus.NEGOTIATING) == False

def test_cancel_transitions():
    """Test cancellation from any state"""
    assert validate_status_transition(SwapStatus.NEGOTIATING, SwapStatus.CANCELLED) == True
    assert validate_status_transition(SwapStatus.AGREED, SwapStatus.CANCELLED) == True
    assert validate_status_transition(SwapStatus.SCHEDULED, SwapStatus.CANCELLED) == True
    assert validate_status_transition(SwapStatus.PENDING_CONFIRMATION, SwapStatus.CANCELLED) == True

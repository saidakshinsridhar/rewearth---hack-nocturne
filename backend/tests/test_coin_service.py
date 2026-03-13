import pytest
from app.services.coin_service import check_coin_eligibility, deduct_coins, SWAP_COST
from app.models import User

def test_check_coin_eligibility_success():
    """Test coin eligibility check with sufficient coins"""
    requester = User(id=1, email="test1@example.com", username="user1", coins=120)
    owner = User(id=2, email="test2@example.com", username="user2", coins=120)
    
    assert check_coin_eligibility(requester, owner) == True

def test_check_coin_eligibility_insufficient_requester():
    """Test coin eligibility check with insufficient requester coins"""
    requester = User(id=1, email="test1@example.com", username="user1", coins=10)
    owner = User(id=2, email="test2@example.com", username="user2", coins=120)
    
    assert check_coin_eligibility(requester, owner) == False

def test_check_coin_eligibility_insufficient_owner():
    """Test coin eligibility check with insufficient owner coins"""
    requester = User(id=1, email="test1@example.com", username="user1", coins=120)
    owner = User(id=2, email="test2@example.com", username="user2", coins=10)
    
    assert check_coin_eligibility(requester, owner) == False

def test_check_coin_eligibility_both_insufficient():
    """Test coin eligibility check with both users having insufficient coins"""
    requester = User(id=1, email="test1@example.com", username="user1", coins=10)
    owner = User(id=2, email="test2@example.com", username="user2", coins=15)
    
    assert check_coin_eligibility(requester, owner) == False

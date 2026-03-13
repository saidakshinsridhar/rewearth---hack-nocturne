#!/usr/bin/env python3
"""
Demo: Insufficient Coins Scenario
"""

from demo_api import ReWearthAPI, MESSAGE_RENDER_MAP

def demo_insufficient_coins():
    """Demonstrate insufficient coins scenario"""
    print("💸 Insufficient Coins Demo")
    print("-" * 30)
    
    api = ReWearthAPI()
    
    # Create users with low coins
    poor_alice = api.create_user("poor@example.com", "poor_alice")
    poor_bob = api.create_user("broke@example.com", "broke_bob")
    
    # Manually set low coins
    poor_alice["coins"] = 10
    poor_bob["coins"] = 15
    
    print(f"Alice coins: {poor_alice['coins']}")
    print(f"Bob coins: {poor_bob['coins']}")
    
    # Create item and swap
    item = api.create_wardrobe_item(poor_alice["id"], "Test Item", "Test", "Test", "M", "Good")
    swap = api.create_swap(item["id"], poor_bob["id"])
    
    print(f"Swap created: ID {swap['id']}")
    
    # Try to accept swap
    msg1 = api.send_message(swap["id"], poor_bob["id"], "ACCEPT_SWAP")
    print(f"Bob: {msg1['rendered_text']}")
    
    msg2 = api.send_message(swap["id"], poor_alice["id"], "ACCEPT_SWAP")
    print(f"System: {msg2['rendered_text']}")
    
    print("❌ Swap rejected due to insufficient coins")

if __name__ == "__main__":
    demo_insufficient_coins()
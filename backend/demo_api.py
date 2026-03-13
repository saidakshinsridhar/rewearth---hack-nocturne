#!/usr/bin/env python3
"""
ReWearth Backend API Demo
Demonstrates all the key features without running the server
"""

import json
from datetime import datetime
from typing import Dict, List, Any

# Mock database
users_db = []
wardrobe_db = []
swaps_db = []
messages_db = []

# Message rendering map
MESSAGE_RENDER_MAP = {
    "ASK_CONDITION": "What is the condition of this item?",
    "ASK_SIZE": "Can you confirm the exact size?",
    "ASK_MORE_PHOTOS": "Could you share more photos of the item?",
    "OFFER_SWAP": "I would like to swap for this item.",
    "ACCEPT_SWAP": "I accept this swap request.",
    "REJECT_SWAP": "Sorry, I cannot swap this item.",
    "PROPOSE_TIME": "Let's meet at the proposed time.",
    "PROPOSE_LOCATION": "Let's meet at this location.",
    "CONFIRM_MEETING": "Meeting confirmed.",
    "READY_TO_SWAP": "I am ready to complete the swap.",
    "NOT_ELIGIBLE_SWAP": "You do not have enough coins to perform this swap."
}

class ReWearthAPI:
    def __init__(self):
        self.next_id = 1
    
    def get_next_id(self):
        current = self.next_id
        self.next_id += 1
        return current
    
    # User endpoints
    def create_user(self, email: str, username: str, avatar_url: str = None, bio: str = None):
        user = {
            "id": self.get_next_id(),
            "email": email,
            "username": username,
            "avatar_url": avatar_url,
            "bio": bio,
            "coins": 120,  # Default coins
            "created_at": datetime.now().isoformat()
        }
        users_db.append(user)
        return user
    
    def get_user(self, user_id: int):
        for user in users_db:
            if user["id"] == user_id:
                return user
        return None
    
    # Wardrobe endpoints
    def create_wardrobe_item(self, user_id: int, title: str, description: str, 
                           category: str, size: str, condition: str, image_url: str = None):
        item = {
            "id": self.get_next_id(),
            "user_id": user_id,
            "title": title,
            "description": description,
            "category": category,
            "size": size,
            "condition": condition,
            "image_url": image_url,
            "is_available": True,
            "created_at": datetime.now().isoformat()
        }
        wardrobe_db.append(item)
        return item
    
    def get_available_items(self):
        return [item for item in wardrobe_db if item["is_available"]]
    
    # Swap endpoints
    def create_swap(self, item_id: int, requester_id: int):
        # Find item and owner
        item = next((i for i in wardrobe_db if i["id"] == item_id), None)
        if not item:
            return {"error": "Item not found"}
        
        if not item["is_available"]:
            return {"error": "Item not available"}
        
        if item["user_id"] == requester_id:
            return {"error": "Cannot swap with yourself"}
        
        swap = {
            "id": self.get_next_id(),
            "item_id": item_id,
            "requester_id": requester_id,
            "owner_id": item["user_id"],
            "status": "negotiating",
            "coins_deducted": False,
            "otp_requester": None,
            "otp_owner": None,
            "confirmed_requester": False,
            "confirmed_owner": False,
            "created_at": datetime.now().isoformat()
        }
        swaps_db.append(swap)
        return swap
    
    def get_swap(self, swap_id: int):
        for swap in swaps_db:
            if swap["id"] == swap_id:
                return swap
        return None
    
    # Chat endpoints
    def send_message(self, swap_id: int, sender_id: int, message_type: str):
        swap = self.get_swap(swap_id)
        if not swap:
            return {"error": "Swap not found"}
        
        # Validate sender is part of swap
        if sender_id not in [swap["requester_id"], swap["owner_id"]]:
            return {"error": "Sender not part of swap"}
        
        # Handle ACCEPT_SWAP logic
        if message_type == "ACCEPT_SWAP":
            # Check if other user already accepted
            existing_accepts = [m for m in messages_db 
                              if m["swap_id"] == swap_id and m["message_type"] == "ACCEPT_SWAP"]
            
            other_user_id = swap["owner_id"] if sender_id == swap["requester_id"] else swap["requester_id"]
            other_accepted = any(m["sender_id"] == other_user_id for m in existing_accepts)
            
            if other_accepted and not swap["coins_deducted"]:
                # Both accepted, check coin eligibility
                requester = self.get_user(swap["requester_id"])
                owner = self.get_user(swap["owner_id"])
                
                if requester["coins"] < 20 or owner["coins"] < 20:
                    # Send NOT_ELIGIBLE_SWAP message
                    ineligible_msg = {
                        "id": self.get_next_id(),
                        "swap_id": swap_id,
                        "sender_id": sender_id,
                        "message_type": "NOT_ELIGIBLE_SWAP",
                        "rendered_text": MESSAGE_RENDER_MAP["NOT_ELIGIBLE_SWAP"],
                        "created_at": datetime.now().isoformat()
                    }
                    messages_db.append(ineligible_msg)
                    return ineligible_msg
                
                # Deduct coins and update swap
                requester["coins"] -= 20
                owner["coins"] -= 20
                swap["coins_deducted"] = True
                swap["status"] = "agreed"
        
        # Create message
        message = {
            "id": self.get_next_id(),
            "swap_id": swap_id,
            "sender_id": sender_id,
            "message_type": message_type,
            "rendered_text": MESSAGE_RENDER_MAP.get(message_type, message_type),
            "created_at": datetime.now().isoformat()
        }
        messages_db.append(message)
        return message
    
    def get_swap_messages(self, swap_id: int):
        return [m for m in messages_db if m["swap_id"] == swap_id]
    
    # OTP endpoints
    def generate_otp(self, swap_id: int, user_id: int):
        import random
        swap = self.get_swap(swap_id)
        if not swap:
            return {"error": "Swap not found"}
        
        if swap["status"] != "pending_confirmation":
            return {"error": "Swap must be in pending_confirmation status"}
        
        otp = random.randint(1000, 9999)
        
        if user_id == swap["requester_id"]:
            swap["otp_requester"] = otp
        elif user_id == swap["owner_id"]:
            swap["otp_owner"] = otp
        else:
            return {"error": "User not part of swap"}
        
        return {"otp": otp, "message": "OTP generated successfully"}
    
    def verify_otp(self, swap_id: int, user_id: int, otp: int):
        swap = self.get_swap(swap_id)
        if not swap:
            return {"error": "Swap not found"}
        
        if user_id == swap["requester_id"]:
            if swap["otp_requester"] != otp:
                return {"error": "Invalid OTP"}
            swap["confirmed_requester"] = True
        elif user_id == swap["owner_id"]:
            if swap["otp_owner"] != otp:
                return {"error": "Invalid OTP"}
            swap["confirmed_owner"] = True
        else:
            return {"error": "User not part of swap"}
        
        # If both confirmed, complete swap
        if swap["confirmed_requester"] and swap["confirmed_owner"]:
            swap["status"] = "completed"
            # Mark item as unavailable
            for item in wardrobe_db:
                if item["id"] == swap["item_id"]:
                    item["is_available"] = False
                    break
        
        return {
            "message": "OTP verified successfully",
            "swap_completed": swap["status"] == "completed"
        }

def demo_full_swap_workflow():
    """Demonstrate a complete swap workflow"""
    print("🌱 ReWearth Backend API Demo")
    print("=" * 50)
    
    api = ReWearthAPI()
    
    # 1. Create users
    print("\n1. Creating users...")
    alice = api.create_user("alice@example.com", "alice_eco", bio="Love sustainable fashion!")
    bob = api.create_user("bob@example.com", "bob_vintage", bio="Vintage clothing enthusiast")
    
    print(f"✅ Alice created: ID {alice['id']}, Coins: {alice['coins']}")
    print(f"✅ Bob created: ID {bob['id']}, Coins: {bob['coins']}")
    
    # 2. Add wardrobe items
    print("\n2. Adding wardrobe items...")
    jacket = api.create_wardrobe_item(
        alice["id"], 
        "Vintage Denim Jacket", 
        "Classic 90s style, excellent condition",
        "Outerwear", "M", "Excellent"
    )
    sweater = api.create_wardrobe_item(
        bob["id"],
        "Wool Sweater",
        "Cozy winter sweater, barely worn",
        "Knitwear", "L", "Good"
    )
    
    print(f"✅ Alice's jacket: {jacket['title']} (ID: {jacket['id']})")
    print(f"✅ Bob's sweater: {sweater['title']} (ID: {sweater['id']})")
    
    # 3. Create swap
    print("\n3. Creating swap...")
    swap = api.create_swap(jacket["id"], bob["id"])
    print(f"✅ Swap created: ID {swap['id']}, Status: {swap['status']}")
    
    # 4. Negotiation chat
    print("\n4. Swap negotiation...")
    
    # Bob asks about condition
    msg1 = api.send_message(swap["id"], bob["id"], "ASK_CONDITION")
    print(f"Bob: {msg1['rendered_text']}")
    
    # Alice offers swap
    msg2 = api.send_message(swap["id"], alice["id"], "OFFER_SWAP")
    print(f"Alice: {msg2['rendered_text']}")
    
    # Bob accepts
    msg3 = api.send_message(swap["id"], bob["id"], "ACCEPT_SWAP")
    print(f"Bob: {msg3['rendered_text']}")
    
    # Alice accepts (triggers coin deduction)
    msg4 = api.send_message(swap["id"], alice["id"], "ACCEPT_SWAP")
    print(f"Alice: {msg4['rendered_text']}")
    
    # Check updated coins and swap status
    alice_updated = api.get_user(alice["id"])
    bob_updated = api.get_user(bob["id"])
    swap_updated = api.get_swap(swap["id"])
    
    print(f"\n💰 Coins after agreement:")
    print(f"   Alice: {alice_updated['coins']} (-20)")
    print(f"   Bob: {bob_updated['coins']} (-20)")
    print(f"📊 Swap status: {swap_updated['status']}")
    print(f"💸 Coins deducted: {swap_updated['coins_deducted']}")
    
    # 5. Meeting scheduling
    print("\n5. Meeting scheduling...")
    msg5 = api.send_message(swap["id"], bob["id"], "PROPOSE_TIME")
    print(f"Bob: {msg5['rendered_text']}")
    
    msg6 = api.send_message(swap["id"], alice["id"], "PROPOSE_LOCATION")
    print(f"Alice: {msg6['rendered_text']}")
    
    msg7 = api.send_message(swap["id"], bob["id"], "CONFIRM_MEETING")
    print(f"Bob: {msg7['rendered_text']}")
    
    # Update swap to pending confirmation
    swap_updated["status"] = "pending_confirmation"
    print(f"📊 Swap status: {swap_updated['status']}")
    
    # 6. OTP verification
    print("\n6. OTP verification...")
    
    # Generate OTPs
    alice_otp = api.generate_otp(swap["id"], alice["id"])
    bob_otp = api.generate_otp(swap["id"], bob["id"])
    
    print(f"🔐 Alice's OTP: {alice_otp['otp']}")
    print(f"🔐 Bob's OTP: {bob_otp['otp']}")
    
    # Verify OTPs
    alice_verify = api.verify_otp(swap["id"], alice["id"], alice_otp["otp"])
    print(f"✅ Alice verified: {alice_verify['message']}")
    
    bob_verify = api.verify_otp(swap["id"], bob["id"], bob_otp["otp"])
    print(f"✅ Bob verified: {bob_verify['message']}")
    print(f"🎉 Swap completed: {bob_verify['swap_completed']}")
    
    # 7. Final status
    print("\n7. Final status...")
    final_swap = api.get_swap(swap["id"])
    final_jacket = next(i for i in wardrobe_db if i["id"] == jacket["id"])
    
    print(f"📊 Final swap status: {final_swap['status']}")
    print(f"👕 Jacket availability: {final_jacket['is_available']}")
    print(f"✅ Requester confirmed: {final_swap['confirmed_requester']}")
    print(f"✅ Owner confirmed: {final_swap['confirmed_owner']}")
    
    # 8. Message history
    print("\n8. Complete message history...")
    all_messages = api.get_swap_messages(swap["id"])
    for i, msg in enumerate(all_messages, 1):
        sender_name = "Alice" if msg["sender_id"] == alice["id"] else "Bob"
        print(f"   {i}. {sender_name}: {msg['rendered_text']}")
    
    print(f"\n🎊 Swap completed successfully!")
    print(f"📈 Total messages exchanged: {len(all_messages)}")
    print("=" * 50)

def demo_insufficient_coins():
    """Demonstrate insufficient coins scenario"""
    print("\n💸 Insufficient Coins Demo")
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
    
    # Try to accept swap
    msg1 = api.send_message(swap["id"], poor_bob["id"], "ACCEPT_SWAP")
    print(f"Bob: {msg1['rendered_text']}")
    
    msg2 = api.send_message(swap["id"], poor_alice["id"], "ACCEPT_SWAP")
    print(f"System: {msg2['rendered_text']}")
    
    print("❌ Swap rejected due to insufficient coins")

if __name__ == "__main__":
    demo_full_swap_workflow()
    demo_insufficient_coins()
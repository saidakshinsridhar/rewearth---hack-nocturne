Feature: Pre-Framed Messages → Human Readable Chat + Swap Eligibility

Goal:

Users should not type messages manually.
They choose predefined actions, but the system renders them as readable chat messages.

Example:

User clicks:

ASK_CONDITION

Chat shows:

User A: "What is the condition of this item?"

This keeps the system structured but natural for users.

BACKEND PROMPT FOR KIRO

Add support for converting predefined chat messages into readable text and validating swap eligibility.

Structured Message System

Users cannot send free text.

Instead they send predefined message types.

Store them in the chat_messages table:

chat_messages
id
swap_id
sender_id
message_type
created_at

Allowed message types:

ASK_CONDITION
ASK_SIZE
ASK_MORE_PHOTOS
OFFER_SWAP
ACCEPT_SWAP
REJECT_SWAP
PROPOSE_TIME
PROPOSE_LOCATION
CONFIRM_MEETING
READY_TO_SWAP
NOT_ELIGIBLE_SWAP
Message Rendering System

Each message type must be converted to a human-readable message before sending to frontend.

Create a mapping function:

Example mapping:

ASK_CONDITION → "What is the condition of this item?"

ASK_SIZE → "Can you confirm the exact size?"

ASK_MORE_PHOTOS → "Could you share more photos of the item?"

OFFER_SWAP → "I would like to swap for this item."

ACCEPT_SWAP → "I accept this swap request."

REJECT_SWAP → "Sorry, I cannot swap this item."

PROPOSE_TIME → "Let's meet at the proposed time."

PROPOSE_LOCATION → "Let's meet at this location."

CONFIRM_MEETING → "Meeting confirmed."

READY_TO_SWAP → "I am ready to complete the swap."

NOT_ELIGIBLE_SWAP → "You currently do not have enough coins to perform a swap."

Return both values to frontend:

message_type
rendered_text
SWAP ELIGIBILITY CHECK

Before allowing OFFER_SWAP or ACCEPT_SWAP, verify coin eligibility.

Rules:

Each swap costs 20 coins per user.

Check:

requester.coins >= 20
owner.coins >= 20

If either user has insufficient coins:

Do not allow swap.

Instead send message:

NOT_ELIGIBLE_SWAP

Rendered text:

"You do not have enough coins to perform this swap."

Return an error response.

SWAP ELIGIBILITY RESPONSE

Backend response example:

{
  eligible: false,
  reason: "insufficient_coins",
  message: "You do not have enough coins to perform this swap."
}

If eligible:

{
  eligible: true
}
FRONTEND FIGMA PROMPT ADDITION

Add a structured chat interface.

Design a chat system where users choose message buttons instead of typing.

CHAT INTERFACE DESIGN

Layout similar to a messaging app.

Left side:

Chat message bubbles.

Right side:

Selectable action buttons.

Example action buttons:

Ask Condition
Ask Size
Ask More Photos
Offer Swap
Accept Swap
Reject Swap
Propose Time
Propose Location
Confirm Meeting
Ready to Swap

When clicked:

The system sends the structured message type and displays the rendered human-readable message.

MESSAGE DISPLAY

Example chat timeline:

User A:
"What is the condition of this item?"

User B:
"The item is in good condition."

User A:
"I would like to swap for this item."

User B:
"I accept this swap request."

These messages are generated from predefined message types.

SWAP ELIGIBILITY UI

When user presses Offer Swap, check eligibility.

If user does not have enough coins show message:

You need at least 20 coins to perform a swap.

Display a button:

Buy Coins
BENEFITS OF THIS FEATURE

This feature improves:

Trust & Safety

Structured communication prevents scams.

UX

Users still see natural language messages.

Hackathon Value

Judges understand the workflow instantly.

Moderation

Platform can control negotiation behavior.

FINAL FEATURE SUMMARY

System now includes:

Coins system
Structured negotiation chat
Pre-framed messages rendered as text
Swap eligibility validation
Coin deduction logic
Meeting scheduling
OTP swap confirmation
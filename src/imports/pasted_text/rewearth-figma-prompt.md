Use this prompt in Figma AI / UI generator.

FIGMA UI DESIGN PROMPT — REWEARTH

You are an expert product designer and UX architect.

Design a modern responsive web UI in Figma for a platform called ReWearth.

ReWearth is a clothing swap marketplace where users upload clothes into a Digital Wardrobe and swap items with other users using coins.

The design should combine:

Instagram-style wardrobe profiles

Marketplace browsing

Structured swap negotiation system

Focus only on frontend UI and user experience.

DESIGN STYLE

Modern SaaS interface.

Clean minimal UI.

Primary color: Green (sustainability theme)

Suggested colors:

Primary Green
#2E7D32

Light Green
#E8F5E9

Background
#FFFFFF

Text
#111111

Typography:

Headings → Inter Bold
Body → Inter Regular

Spacing system:

8px layout grid.

NAVBAR

Sticky navbar visible on every page.

Left:

ReWearth logo

Navigation:

Marketplace
Green Alternatives

Right side:

Add Item
Coins Balance
Profile
Login / Logout

LANDING PAGE

Hero Section:

Headline:

Swap Fashion. Save Money. Reduce Waste.

Subtext:

Exchange clothes with other users instead of buying new ones.

CTA Buttons:

Explore Marketplace
Build Your Digital Wardrobe

Add section below:

How It Works

Step 1
Upload clothes

Step 2
Browse marketplace

Step 3
Negotiate swap

Step 4
Meet and exchange

MARKETPLACE PAGE

Grid layout displaying clothing items.

Layout:

3 columns desktop
2 columns tablet
1 column mobile

Item card displays:

Clothing image
Title
Size
Condition
Owner username

Hover interaction:

Card elevation
Image zoom.

Clicking card opens Item Detail Page.

Top filters:

Search bar
Category filter
Size filter.

ITEM DETAIL PAGE

Layout:

Left side:

Large item image.

Right side:

Item information.

Display:

Title
Description
Category
Size
Condition
Owner username

Buttons:

View Profile
Request Swap

Display swap cost:

Swap Cost: 20 Coins

PROFILE PAGE (INSTAGRAM STYLE)

Route concept:

/profile/[username]

Profile header includes:

Avatar
Username
Bio
Coin balance

Example:

Coins: 80

Do NOT include:

Follow button
Add Item button

DIGITAL WARDROBE GRID

Below profile header display wardrobe items.

Layout:

3 column grid
Square images

Example:

Item Item Item
Item Item Item
Item Item Item

Clicking item opens item detail page.

ADD ITEM PAGE

Route:

/wardrobe/add-item

Upload form fields:

Title
Description
Category
Size
Condition
Upload Image

Image uploader supports drag and drop.

Primary button:

Upload Item.

STRUCTURED CHAT NEGOTIATION UI

Instead of typing messages, users select predefined buttons.

Design a chat interface where users can click preset options.

Message buttons include:

Ask Condition
Ask Size
Ask More Photos
Offer Swap
Accept Swap
Reject Swap
Propose Time
Propose Location
Confirm Meeting

These appear as clickable buttons.

Example UI:

[Ask Condition]
[Ask Size]
[Ask More Photos]

Messages appear in a chat timeline.

SWAP SCHEDULING UI

After both users accept swap:

Show scheduling interface.

Options:

Propose Meeting Time
Propose Meeting Location
Confirm Meeting

Display:

Meeting location
Meeting time

SWAP CONFIRMATION UI

When users meet physically:

Show Confirm Swap screen.

Step 1

User presses:

Confirm Swap

System generates 4-digit OTP

Example:

4832

Step 2

Second user enters OTP.

Input field:

Enter OTP

Button:

Verify Swap

GREEN ALTERNATIVES PAGE

Display sustainable fashion brands.

Grid layout of brand cards.

Card includes:

Brand logo
Brand name
Description
Visit Website button

Top section:

Featured Sustainable Brands.

FIGMA FRAMES

Create frames for:

Landing Page
Marketplace
Item Detail
Profile Page
Add Item Page
Swap Chat Screen
Swap Scheduling Screen
OTP Confirmation Screen
Green Alternatives Page

Also include Design System page.

FINAL DESIGN GOAL

The UI should feel like a social fashion marketplace similar to Instagram but focused on clothing swapping and sustainable fashion.

Design must be:

Clean
Minimal
Modern
Mobile friendly.

2️⃣ BACKEND PROMPT (FOR KIRO)

Use this in Kiro to build backend logic.

BACKEND SYSTEM PROMPT — REWEARTH

Implement the backend logic for a clothing swap platform called ReWearth.

The platform allows users to upload clothing items and swap them using a coin-based system with structured negotiation and OTP confirmation.

Use Supabase PostgreSQL for database.

COIN SYSTEM

Rules:

Each new user starts with 120 coins.

Each swap costs 20 coins per user.

Coins should only be deducted after both users confirm the swap agreement.

Before confirming swap, check if both users have at least 20 coins.

If insufficient coins, prevent swap and return error.

Update users table:

Add column:

coins INT DEFAULT 120

DATABASE TABLES
USERS

Fields:

id
email
username
avatar_url
bio
coins
created_at

WARDROBE_ITEMS

Fields:

id
user_id
title
description
category
size
condition
image_url
is_available
created_at

SWAPS

Fields:

id
item_id
requester_id
owner_id
status
coins_deducted
otp_requester
otp_owner
confirmed_requester
confirmed_owner
created_at

Status values:

negotiating
agreed
scheduled
pending_confirmation
completed
cancelled

CHAT_MESSAGES

Fields:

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

Users cannot send free text messages.

Only predefined message types.

SWAP NEGOTIATION LOGIC

Workflow:

Swap request created

Status = negotiating

Users send structured messages.

When both users send:

ACCEPT_SWAP

Update swap:

status = agreed

COIN DEDUCTION LOGIC

When swap becomes agreed:

Check:

user.coins >= 20

If both valid:

Deduct coins:

requester.coins -= 20
owner.coins -= 20

Update swap:

coins_deducted = true
status = scheduled

MEETING SCHEDULING

Users can send messages:

PROPOSE_TIME
PROPOSE_LOCATION
CONFIRM_MEETING

When meeting confirmed:

status = pending_confirmation

OTP CONFIRMATION

When user presses Confirm Swap:

Generate 4 digit OTP.

Example:

4832

Store OTP in swap record.

Second user enters OTP.

If OTP matches:

swap.status = completed

Mark:

confirmed_requester = true
confirmed_owner = true

SWAP WORKFLOW STATE MACHINE

Implement status transitions.

Flow:

Swap request created → negotiating

Both users ACCEPT_SWAP → agreed

Coins deducted → scheduled

Meeting confirmed → pending_confirmation

OTP verified → completed

FINAL BACKEND REQUIREMENTS

Ensure:

Coins deducted correctly

OTP verification works

Swap workflow follows state machine

Structured chat messages only

Prevent swaps when coins are insufficient
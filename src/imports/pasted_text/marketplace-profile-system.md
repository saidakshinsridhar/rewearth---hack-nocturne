MARKETPLACE BEHAVIOR

Marketplace page route:

/marketplace

The marketplace displays all wardrobe items where:

is_available = true

Each marketplace card must display:

Item Image

Title

Size

Condition

Owner username

When a user clicks a marketplace item card:

Open the Item Detail Page

The item detail page must include a View Profile button.

Clicking View Profile must navigate to:

/profile/[username]

This loads the seller's public profile.

PROFILE SYSTEM (Instagram Style)

Profiles must behave like Instagram profile pages.

Route:

/profile/[username]

The same UI component must be used for:

Viewing your own profile

Viewing another user's profile

There should NOT be separate profile designs.

PROFILE HEADER

The profile header must include:

Avatar

Username

Bio

Do NOT include:

Follow button

Message button

Add Item button

The profile header should remain minimal.

DIGITAL WARDROBE GRID

Below the profile header display the Digital Wardrobe Grid.

The wardrobe grid must behave like Instagram post grids.

Requirements:

3 column grid layout

Square images

Equal spacing

Responsive layout

Each grid item displays:

Clothing image

Title overlay (optional)

Grid layout example:

[ item ] [ item ] [ item ]
[ item ] [ item ] [ item ]
[ item ] [ item ] [ item ]

Clicking a grid item opens the item detail page.

ADDING ITEMS

Items must NOT be added from the profile page.

Remove any Add Item button from the profile UI.

Users must add items only through this page:

/wardrobe/add-item

Navigation to add items should be accessible through the Navbar.

Navbar link:

Add Item
OWN PROFILE VS OTHER PROFILE

The UI layout must remain identical.

When viewing your own profile:

Same grid layout

Same header

No extra buttons

The system must NOT introduce extra controls.

This keeps the experience consistent and Instagram-like.

NAVIGATION FLOW

User flow should be:

Marketplace
   ↓
Item Detail
   ↓
View Profile
   ↓
Seller Profile
   ↓
Browse Wardrobe Grid
DESIGN REQUIREMENT

The profile grid must visually resemble the Instagram profile layout:

square images

tight grid spacing

responsive mobile layout

smooth hover effect

Do not use list views.

Components Used

Profile should use these components:

ProfileHeader.tsx
WardrobeGrid.tsx
WardrobeItemCard.tsx

WardrobeGrid must render wardrobe items in Instagram-style grid format.
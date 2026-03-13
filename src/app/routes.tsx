import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Redirect } from "./components/Redirect";
import { LandingPage } from "./pages/LandingPage";
import { MarketplacePage } from "./pages/MarketplacePage";
import { ItemDetailPage } from "./pages/ItemDetailPage";
import { ProfilePage } from "./pages/ProfilePage";
import { MessagingPage } from "./pages/MessagingPage";
import { AddItemPage } from "./pages/AddItemPage";
import { GreenAlternativesPage } from "./pages/GreenAlternativesPage";
import { SwapSchedulingPage } from "./pages/SwapSchedulingPage";
import { SwapConfirmationPage } from "./pages/SwapConfirmationPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: LandingPage },
      { path: "marketplace", Component: MarketplacePage },
      { path: "item/:id", Component: ItemDetailPage },
      { path: "profile/:username", Component: ProfilePage },
      { path: "messages", Component: MessagingPage },
      { 
        path: "add-item", 
        element: <Redirect to="/wardrobe/add-item" />
      },
      { path: "wardrobe/add-item", Component: AddItemPage },
      { path: "green-alternatives", Component: GreenAlternativesPage },
      { path: "swap-scheduling", Component: SwapSchedulingPage },
      { path: "swap-confirmation", Component: SwapConfirmationPage },
      { 
        path: "*", 
        element: <Redirect to="/" />
      },
    ],
  },
]);
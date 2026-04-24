import { createBrowserRouter } from "react-router";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import DashboardLayout from "./components/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import UploadMedia from "./pages/UploadMedia";
import VerifyMedia from "./pages/VerifyMedia";
import PiracyDetection from "./pages/PiracyDetection";
import Analytics from "./pages/Analytics";
import MediaDetail from "./pages/MediaDetail";
import Settings from "./pages/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Landing,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/signup",
    Component: Signup,
  },
  {
    path: "/dashboard",
    Component: DashboardLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "upload", Component: UploadMedia },
      { path: "verify", Component: VerifyMedia },
      { path: "piracy-detection", Component: PiracyDetection },
      { path: "analytics", Component: Analytics },
      { path: "media/:id", Component: MediaDetail },
      { path: "settings", Component: Settings },
    ],
  },
]);

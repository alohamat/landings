import { Routes, Route } from "react-router-dom"
import InitialPage from "./InitialPage"
import GlassPage from "./apps/glass/GlassLanding"
import OrganicPage from "./apps/organic/OrganicLanding"
import DarkPage from "./apps/dark/DarkLanding"


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<InitialPage />} />
      <Route path="/glass" element={<GlassPage />} />
      <Route path="/organic" element={<OrganicPage />} />
      <Route path="/dark" element={<DarkPage />} />
    </Routes>
  )
}
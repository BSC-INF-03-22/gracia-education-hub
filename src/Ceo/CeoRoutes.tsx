
import { Navigate, Route, Routes } from "react-router-dom";

import { getMockRole } from "../auth/mockAuth";

import CeoLayout from "./components/CeoLayout";
import Overview from "./pages/Overview";
import AcademicOversight from "./pages/AcademicOversight";
import Departments from "./pages/Departments";
import Finance from "./pages/Finance";
import People from "./pages/People";
import Approvals from "./pages/Approvals";
import ReportsStrategy from "./pages/ReportsStrategy";

function ComingSoon() {
  return (
    <div className="ceo-page">
      <div className="ceo-page-heading">
        <span className="ceo-eyebrow">EXECUTIVE WORKSPACE</span>
        <h1>This section is being prepared</h1>
        <p>
          This section will provide information and tools relevant to
          your executive responsibilities.
        </p>
      </div>
    </div>
  );
}

export default function CeoRoutes() {
  const isAuthorized = getMockRole() === "ceo";

  if (!isAuthorized) {
    return <Navigate to="/staff-portal" replace />;
  }

  return (
    <Routes>
      <Route element={<CeoLayout />}>
        <Route index element={<Overview />} />

        <Route path="academics" element={<AcademicOversight />} />
        <Route path="departments" element={<Departments />} />
        <Route path="finance" element={<Finance />} />
        <Route path="people" element={<People />} />
        <Route path="approvals" element={<Approvals />} />
        <Route path="reports" element={<ReportsStrategy />} />
        <Route path="settings" element={<ComingSoon />} />

        <Route
          path="*"
          element={<Navigate to="/ceo-portal" replace />}
        />
      </Route>
    </Routes>
  );
}

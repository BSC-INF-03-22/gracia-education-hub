
import { Routes, Route, Navigate } from "react-router-dom";

import { getMockRole } from "../auth/mockAuth";

import IctLayout from "./components/IctLayout";
import IctOverview from "./pages/IctOverview";
import AccountManagement from "./pages/AccountManagement";
import RolesPermissions from "./pages/RolesPermissions";
import AccessRequests from "./pages/AccessRequests";
import AuditLogs from "./pages/AuditLogs";
import SecurityCentre from "./pages/SecurityCentre";
import AuthenticationSecurity from "./pages/AuthenticationSecurity";
import SystemsInfrastructure from "./pages/SystemsInfrastructure";

export default function IctRoutes() {
  if (getMockRole() !== "ict") {
    return <Navigate to="/staff-portal" replace />;
  }

  return (
    <Routes>
      <Route element={<IctLayout />}>
        <Route index element={<IctOverview />} />
         <Route path="audit-logs" element={<AuditLogs />} />
        <Route
          path="accounts"
          element={<AccountManagement />}
        />
        <Route path="roles" element={<RolesPermissions />} />
          <Route path="access-requests" element={<AccessRequests />} />
          <Route
  path="authentication"
  element={<AuthenticationSecurity />}
/>
       <Route path="systems" element={<SystemsInfrastructure />} />
          
        <Route path="security" element={<SecurityCentre />} />
        <Route
          path="*"
          element={<Navigate to="/ict-portal" replace />}
        />
      </Route>
    </Routes>
  );
}
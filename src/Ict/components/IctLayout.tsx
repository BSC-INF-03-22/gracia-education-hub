
import { Navigate, Outlet } from "react-router-dom";

import { getMockRole } from "../../auth/mockAuth";

import IctSidebar from "./IctSidebar";
import IctTopbar from "./IctTopbar";

import "../styles/IctLayout.scss";
import "../styles/IctPages.scss";

export default function IctLayout() {
  if (getMockRole() !== "ict") {
    return <Navigate to="/staff-portal" replace />;
  }

  return (
    <div className="ict-system">
      <IctSidebar />

      <div className="ict-main">
        <IctTopbar />

        <main className="ict-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

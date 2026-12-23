
import { Navigate, Outlet } from "react-router-dom";

import { getMockRole } from "../../auth/mockAuth";

import EducatorSidebar from "../components/EducatorSidebar";
import EducatorTopbar from "../components/EducatorTopbar";

import "../styles/educatorLayout.scss";
import "../styles/educatorSidebar.scss";
import "../styles/educatorTopbar.scss";

export default function EducatorLayout() {
  if (getMockRole() !== "edu") {
    return <Navigate to="/staff-portal" replace />;
  }

  return (
    <div className="educator-system">
      <EducatorSidebar />

      <div className="educator-main">
        <EducatorTopbar />

        <main className="educator-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

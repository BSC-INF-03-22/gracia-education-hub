
import { Routes, Route } from "react-router-dom";

import EducatorLayout from "./layouts/EducatorLayout";
import EducatorDashboard from "./pages/EducatorDashboard";
import MyTeaching from "./pages/MyTeaching";
import LearningMaterials from "./pages/LearningMaterials";
import TeachingSchedules from "./pages/TeachingSchedules";
import GradeManagement from "./pages/GradeManagement";

interface EducatorSectionProps {
  title: string;
  description: string;
}

function EducatorSection({
  title,
  description,
}: EducatorSectionProps) {
  return (
    <section className="educator-page">
      <div className="educator-page-header">
        <div>
          <span className="educator-page-eyebrow">
            EDUCATOR WORKSPACE
          </span>

          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>

      <div className="educator-panel">
        <h2>{title}</h2>

        <p>
          This section is being prepared for the Gracia Education Hub
          Educator Workspace.
        </p>
      </div>
    </section>
  );
}

export default function EducatorRoutes() {
  return (
    <Routes>
      <Route element={<EducatorLayout />}>
        <Route index element={<EducatorDashboard />} />

        <Route
          path="teaching"
          element={<MyTeaching />}
        />

        <Route
          path="materials"
          element={<LearningMaterials />}
        />
      <Route
  path="grades"
  element={<GradeManagement />}
/>
     

           <Route
  path="schedules"
  element={<TeachingSchedules />}
/>
        <Route
          path="profile"
          element={
            <EducatorSection
              title="My Profile"
              description="View and manage your educator account information."
            />
          }
        />
      </Route>
    </Routes>
  );
}

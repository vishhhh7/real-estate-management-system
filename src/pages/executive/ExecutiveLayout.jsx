import { Outlet } from "react-router-dom";
import ExecutiveSidebar from "./ExecutiveSidebar";
import ExecutiveHeader from "./ExecutiveHeader";
import "./executive.css";

function ExecutiveLayout() {
  return (
    <div className="executive-layout">
      <ExecutiveSidebar />

      <div className="executive-main">
        <ExecutiveHeader />

        <main className="executive-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default ExecutiveLayout;

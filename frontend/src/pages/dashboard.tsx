// src/pages/dashboard.tsx
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { SectionCards } from "@/components/section-cards";
import Navigation from "@/components/Navigation";
// ✅ safer relative path import for JSON
import tourismDataRaw from "../data/data.json";

const Dashboard = () => {
  // Transform tourism JSON to match DataTable type
  const tourismData = tourismDataRaw.map((item) => ({
    id: item.id,
    header: item.name,                  // name -> header
    type: item.category,                // category -> type
    status: item.status,
    target: item.visitorsThisMonth.toString(), // number -> string
    limit: item.capacityLimit.toString(),      // number -> string
    reviewer: item.reviewer,
  }));

  return (
    <div className="relative min-h-screen bg-[#F5F2EC]">
      {/* Fixed Navbar */}
      <Navigation />

      {/* Page Content */}
      <div className="relative z-10 flex flex-col gap-6 p-6 pt-32 text-[#333333]">
        {/* Cards */}
        <SectionCards />

        {/* Chart */}
        <ChartAreaInteractive />

        {/* Table (optional, themed later) */}
        {/* <DataTable data={tourismData} /> */}
      </div>
    </div>
  );
};

export default Dashboard;

import AnalyticsPieChart from "../../components/Charts/AnalyticsPieChart/AnalyticsPieChart";
import AnomalyAreaChart from "../../components/Charts/AreaChart/AreaChart";
import Guage from "../../components/Charts/Guage/Guage";
import ComponentHealthChart from "../../components/Charts/ComponentHealthChart/ComponentHealthChart";
export default function AnalyticsView() {
  return (
    <>
      <div className="bg-white mt-6 border border-gray-200 p-8 rounded-md flex flex-col gap-6 w-full">
        <h2 className="text-xl font-semibold">Analytics</h2>

        {/* Fixed Grid Layout */}
        <div className="grid grid-cols-3 gap-4 w-full">
          {/* Row 1: 3 columns */}
          <div className="col-span-1">
            <Guage value={80}></Guage>
          </div>
          <div className="col-span-1">
            <AnalyticsPieChart low={350} medium={520} high={330} />
          </div>
          <div className="col-span-1">
            <ComponentHealthChart />
          </div>

          {/* Row 2: full width */}
          <div className="col-span-3">
            <AnomalyAreaChart />
          </div>
        </div>
      </div>
    </>
  );
}

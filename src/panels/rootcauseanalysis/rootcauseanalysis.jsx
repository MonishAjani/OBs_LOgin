import RcaTable from "../../components/Tables/rcatable";
import "./rootcauseanalysis.css";

export default function RootCauseAnalysis() {
    return (
        <div className="bg-white mt-6 border border-gray-200 p-8 rounded-md flex flex-col gap-6 w-full">
            <RcaTable />
        </div>
    );
}
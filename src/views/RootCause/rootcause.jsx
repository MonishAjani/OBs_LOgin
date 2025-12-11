import SimpleRcaTable from "../../components/Tables/simple-rcatable";

export default function RootCauseView({ selectedRcaId }) {
  return (
    <>
      <div className="bg-white mt-6 border border-gray-200 p-8 rounded-md flex flex-col gap-6 w-full">
        <SimpleRcaTable selectedRcaId={selectedRcaId} />
      </div>
    </>
  );
}

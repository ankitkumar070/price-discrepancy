// src/components/Loader.jsx
export default function Loader() {
  return (
    <div className="flex justify-center items-center py-8">
      <div className="animate-spin rounded-full h-8 w-8 border-t-4 border-[#ff9900] border-solid"></div>
      <span className="ml-3 text-[#ff9900] font-semibold">Loading...</span>
    </div>
  );
}

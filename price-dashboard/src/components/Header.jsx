// src/components/Header.jsx
export default function Header({ onRefresh, loading }) {
  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-2xl font-bold text-[#1a1a1a]">
        Halfords Price Discrepancy Dashboard
      </h1>
      <button
        onClick={onRefresh}
        disabled={loading}
        className="bg-[#ff9900] text-black font-semibold px-4 py-2 rounded-lg hover:bg-[#e68a00] disabled:opacity-50 shadow-md"
      >
        {loading ? "Loading..." : "Refresh Data"}
      </button>
    </div>
  );
}

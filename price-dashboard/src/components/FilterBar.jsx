// src/components/FilterBar.jsx
export default function FilterBar({ filter, setFilter, search, setSearch }) {
  return (
    <div className="flex justify-between mb-6">
      <div>
        <label className="mr-2 font-medium text-[#333]">Filter:</label>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-[#0e0b0b] rounded-md px-2 text-gray-800 py-1 focus:outline-none focus:border-[#ff9900] bg-grey-100"
        >
          <option value="all">All</option>
          <option value="discrepancy">Only Discrepancies</option>
        </select>
      </div>

      <input
        type="text"
        placeholder="Search by Product ID"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border border-[#ccc] rounded-md text-gray-800 px-3 py-1 w-64 focus:outline-none focus:border-[#ff9900] bg-white"
      />
    </div>
  );
}

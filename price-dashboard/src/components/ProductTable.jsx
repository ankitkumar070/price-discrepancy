// src/components/ProductTable.jsx
export default function ProductTable({ data }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse rounded-lg overflow-hidden">
        <thead>
          <tr className="bg-[#ff9900] text-left text-white">
            <th className="p-3 border border-[#ddd]">Product ID</th>
            <th className="p-3 border border-[#ddd]">Product name</th>
            <th className="p-3 border border-[#ddd]">Excel Was Price</th>
            <th className="p-3 border border-[#ddd]">Live Was Price</th>
            <th className="p-3 border border-[#ddd]">Excel Now Price</th>
            <th className="p-3 border border-[#ddd]">Live Now Price</th>
            <th className="p-3 border border-[#ddd]">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center p-4  text-gray-500 first-letter: bg-white">
                No data found
              </td>
            </tr>
          ) : (
            data.map((item, i) => (
              <tr key={i} className="hover:bg-[#fff8f0] transition border-b border-[#eee]">
                <td className="border border-[#ddd]   text-gray-500 ">{item.id}</td>
                <td className="border border-[#ddd]   text-gray-500 ">{item.name}</td>

                <td className="border border-[#ddd]   text-gray-500 ">{item.wasPrice}</td>
                <td className="border border-[#ddd]   text-gray-500 ">{item.livePrice}</td>
                <td className="border border-[#ddd]   text-gray-500 ">{item.nowPrice}</td>
                <td className="border border-[#ddd]   text-gray-500 ">{item.livePrice}</td>
                <td
                  className={`border border-[#ddd] p-3 font-semibold text-center ${
                    item.status.toLowerCase().includes("no discrepancy")
                      ? "text-green-700 bg-green-50"
                      : "text-red-700 bg-red-50"
                  }`}
                >
                  {item.status}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

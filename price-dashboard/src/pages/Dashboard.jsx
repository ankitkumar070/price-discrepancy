// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import FilterBar from "../components/FilterBar";
import ProductTable from "../components/ProductTable";
import Loader from "../components/Loader";
import Card from "../components/card";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/report");
       // will mock later
    //    res.json();
      setData(res.data);
    } catch (err) {
      console.error("Failed to fetch data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);
 let discrepancy = 0;
 for(let i=0;i<data.length;i++){
    if(data[i].status.toLowerCase() !== "no discrepancy"){
        discrepancy++;
    }
}
  const filteredData = data.filter((item) => {
    if (filter === "discrepancy" && item.status.toLowerCase() === "no discrepancy") return false;
    if (search && !item.id.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#1a1a1a] p-6 flex justify-center items-start">
      <div className="max-w-6xl w-full bg-[#f4f2ef] shadow-xl rounded-2xl p-6 border-t-8 border-[#ff9900]">
        <Header onRefresh={fetchData} loading={loading} />
        <Card title="Discrepancies" children={discrepancy}/>
        <FilterBar filter={filter} setFilter={setFilter} search={search} setSearch={setSearch} />
        {loading ? <Loader /> : <ProductTable data={filteredData} />}
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import Table from "./components/Table";
import { fetchTableData } from "./api";
import { data as mockData } from './data'

export default function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      const res = await fetchTableData();
      if (isMounted) {
        setData(res);
      }
    };

    fetchData();

    const interval = setInterval(fetchData, 10000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>

      {data.length === 0 ? (
        <div>Загрузка...</div>
      ) : (
        <Table data={data} />
      )}

    </div>
  );
}
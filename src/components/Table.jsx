import { useState } from "react";
import Chart from "./Chart";
import './table.css'
import { fetchChartData } from "../api";

export default function Table({ data }) {
    const [activeIndex, setActiveIndex] = useState(null);
    const [chartData, setChartData] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleClick = async (index, row) => {
        if (index === activeIndex) {
            setActiveIndex(null);
            return;
        }

        setActiveIndex(index);
        setLoading(true);

        const res = await fetchChartData(row.today, row.yesterday, row.week);
        setChartData(res);

        setLoading(false);
    };

    const getDiff = (today, yesterday) => {
        if (yesterday === 0) return 0;
        const diff = ((today - yesterday) / yesterday) * 100;
        return diff.toFixed(0);
    };

    const c = { good: 'rgb(236, 247, 231)', bad: 'rgb(254, 230, 230)' }

    return (
        <table border="0" cellPadding="10">
            <thead>
                <tr>
                    <th>Показатель</th>
                    <th>Текущий день</th>
                    <th>Вчера</th>
                    <th>Этот день недели</th>
                </tr>
            </thead>
            <tbody>
                {data.map((row, index) => (
                    <>
                        <tr
                            key={index}
                            onClick={() => handleClick(index, row)}
                        >
                            <td>{row.name}</td>
                            <td style={{ backgroundColor: 'rgb(237, 248, 255)' }}>{row.today}</td>
                            <td style={{ backgroundColor: getDiff(row.today, row.yesterday) >= 0 ? c.good : c.bad }}>
                                {row.yesterday} <span style={{ color: getDiff(row.today, row.yesterday) >= 0 ? 'green' : "red" }}>{getDiff(row.today, row.yesterday)}%</span>
                            </td>
                            <td style={{ backgroundColor: row.today > row.week ? c.good : row.today === row.week ? null : c.bad }}>{row.week}</td >
                        </tr>

                        {activeIndex === index && (
                            <tr className="chart-row">
                                <td colSpan="4">
                                    {loading ? (
                                        <div>Загрузка...</div>
                                    ) : (
                                        <Chart data={chartData} />
                                    )}
                                </td>
                            </tr>
                        )}
                    </>
                ))
                }
            </tbody >
        </table >
    );
}
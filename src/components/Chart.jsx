import {
    Chart as ChartJS,
    LineElement,
    PointElement,
    LinearScale,
    CategoryScale
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale);

export default function Chart({ data }) {
    const chartData = {
        labels: ["0", "1", "2", "3", "4", "5", "6"],
        datasets: [
            {
                data,
                borderColor: "#2e7d32",
                tension: 0.4
            }
        ]
    };

    return <Line data={chartData} />;
}
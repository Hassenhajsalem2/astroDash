import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function DoughnutChart({ data }) {
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'right',
                labels: {
                    color: '#9ca3af',
                    usePointStyle: true,
                    pointStyle: 'circle',
                    padding: 20,
                }
            },
            tooltip: {
                backgroundColor: 'rgba(17, 24, 39, 0.9)',
                bodyColor: '#cbd5e1',
                padding: 10,
                displayColors: false,
            }
        },
        cutout: '70%',
        borderWidth: 0,
    };

    return (
        <div className="w-full h-full">
            <Doughnut data={data} options={options} />
        </div>
    );
}

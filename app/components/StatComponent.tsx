// NextJS React component: NextChartDemo.jsx
// Usage: paste this file into a Next.js page or component
// Install required packages:
//   npm install react-chartjs-2 chart.js
// If using Tailwind, it's already compatible.
'use client'
import React, { useEffect, useState } from 'react'
import { Line, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import type { ChartOptions } from 'chart.js'
import axiosLoginClient from '../apis/axiosLoginClient'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
)

export default function NextChartDemo() {
  const [isLoading, setIsLoading] = useState(true);
  const [capitalData, setCapitalData] = useState({
    labels: ['2024-12-01', '2024-12-02', '2024-12-03', '2024-12-04', '2024-12-05', '2024-12-06', '2024-12-07'],
    datasets: [
      {
        label: 'Tổng vốn các account',
        data: [50000, 65000, 58000, 72000, 68000, 75000, 82000],
        backgroundColor: [
          'rgba(75, 192, 192, 0.7)',
          'rgba(75, 192, 192, 0.7)',
          'rgba(75, 192, 192, 0.7)',
          'rgba(75, 192, 192, 0.7)',
          'rgba(75, 192, 192, 0.7)',
          'rgba(75, 192, 192, 0.7)',
          'rgba(75, 192, 192, 0.7)',
        ],
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      }
    ]
  })

  const [profitData, setProfitData] = useState({
    labels: ['2024-12-01', '2024-12-02', '2024-12-03', '2024-12-04', '2024-12-05', '2024-12-06', '2024-12-07'],
    datasets: [
      {
        label: 'Tổng lãi các account',
        data: [2500, 3200, 2800, 4100, 3600, 4500, 5200],
        backgroundColor: [
          'rgba(75, 192, 75, 0.7)',
          'rgba(75, 192, 75, 0.7)',
          'rgba(75, 192, 75, 0.7)',
          'rgba(75, 192, 75, 0.7)',
          'rgba(75, 192, 75, 0.7)',
          'rgba(75, 192, 75, 0.7)',
          'rgba(75, 192, 75, 0.7)',
        ],
        borderColor: 'rgba(75, 192, 75, 1)',
        borderWidth: 1,
      }
    ]
  })

  // Ensure chart.js is loaded on client
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      require('chart.js/auto')
    }
    getList();
  }, [])

  const getList = async () => {
    setIsLoading(true);
    let response = await axiosLoginClient.get("partner/stat", { params: {}});
    // setList(response.data.accounts);
    console.log('Stat response', response.data);
    setCapitalData({
      labels: response.data.dates,
      datasets: [
        {
          label: 'Tổng số vốn',
          data: response.data.data_balance,
          backgroundColor: [
            'rgba(75, 192, 192, 0.7)',
            'rgba(75, 192, 192, 0.7)',
            'rgba(75, 192, 192, 0.7)',
            'rgba(75, 192, 192, 0.7)',
            'rgba(75, 192, 192, 0.7)',
            'rgba(75, 192, 192, 0.7)',
            'rgba(75, 192, 192, 0.7)',
          ],
          borderColor: 'rgba(75, 192, 192, 1)',
          borderWidth: 1,
        }
      ]
    });

    setProfitData({
      labels: response.data.dates,
      datasets: [
        {
          label: 'Tổng lãi',
          data: response.data.data_profit,
          backgroundColor: [
            'rgba(75, 192, 75, 0.7)',
            'rgba(75, 192, 75, 0.7)',
            'rgba(75, 192, 75, 0.7)',
            'rgba(75, 192, 75, 0.7)',
            'rgba(75, 192, 75, 0.7)',
            'rgba(75, 192, 75, 0.7)',
            'rgba(75, 192, 75, 0.7)',
          ],
          borderColor: 'rgba(75, 192, 75, 1)',
          borderWidth: 1,
        }
      ]
    });
    setIsLoading(false);
  };

  const lineOptions: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: { position: 'top' }
    },
    scales: {
      y: { beginAtZero: true }
    }
  }

  const barOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: { legend: { position: 'top' } },
    scales: { y: { beginAtZero: true } }
  }

  const columnOptions: ChartOptions<'bar'> = {
    indexAxis: 'y',
    responsive: true,
    plugins: { legend: { position: 'top' } },
    scales: { x: { beginAtZero: true } }
  }

  const capitalOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Tổng vốn các account theo ngày' }
    },
    scales: { y: { beginAtZero: true } }
  }

  const profitOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Tổng lãi các account theo ngày' }
    },
    scales: { y: { beginAtZero: true } }
  }

  return (
    <div className="mt-3">
      <h2 className="text-2xl font-semibold mb-4">Thống kê tài chính</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-4 shadow rounded bg-white">
          <h3 className="font-medium mb-2">Tổng vốn các account</h3>
          <div className="h-[300px] md:h-[360px]">
            <Bar data={capitalData} options={capitalOptions} />
          </div>
        </div>

        <div className="card p-4 shadow rounded bg-white">
          <h3 className="font-medium mb-2">Tổng lãi các account</h3>
          <div className="h-[300px] md:h-[360px]">
            <Bar data={profitData} options={profitOptions} />
          </div>
        </div>
      </div>
    </div>
  )
}

import React, { useState, useEffect } from 'react';
import { ResponsiveBar } from '@nivo/bar';
import { Loader2 } from 'lucide-react';

// Nivo theme configuration to match our dark, Stripe-like aesthetic
const chartTheme = {
    background: "transparent",
    textColor: "#d1d5db", // gray-300
    fontSize: 12,
    axis: {
        domain: {
            line: {
                stroke: "#4b5563", // gray-600
                strokeWidth: 1,
            },
        },
        ticks: {
            line: {
                stroke: "#4b5563",
                strokeWidth: 1,
            },
            text: {
                fill: "#9ca3af", // gray-400
            }
        },
        legend: {
            text: {
                fill: "#d1d5db",
                fontSize: 14,
            },
        },
    },
    grid: {
        line: {
            stroke: "rgba(255, 255, 255, 0.05)",
            strokeWidth: 1,
        },
    },
    tooltip: {
        container: {
            background: "#1E2A47",
            color: "#ffffff",
            border: "1px solid rgba(255, 255, 255, 0.1)",
        },
    },
};

const CustomTooltip = ({ id, value, indexValue }) => (
    <div className="bg-[#0D1117] p-3 rounded-md border border-gray-700 shadow-lg">
      <p className="text-sm font-bold text-white">{`Week of ${indexValue}`}</p>
      <p className="text-sm text-gray-300">
        <span className="font-semibold text-[#F38020]">{value}</span> copies
      </p>
    </div>
);


const ChartsPage = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/api/stats');
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const rawData = await response.json();
                
                // Transform data for Nivo
                const formattedData = rawData.map(item => ({
                    week: item.week_start_date,
                    copies: item.total_copies,
                }));
                setData(formattedData);

            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-96">
                <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-900/50 border border-red-500/50 text-red-300 p-4 rounded-md text-center">
                <p className="font-semibold">Failed to load chart data.</p>
                <p className="text-sm mt-1">Error: {error}</p>
            </div>
        );
    }
    
    if (data.length === 0) {
        return <p className="text-center text-gray-400">No prompt usage data available yet.</p>
    }

    return (
        <div>
            <header className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight text-white">Prompt Analytics</h1>
                <p className="mt-2 text-lg text-gray-400">Weekly prompt copy counts</p>
            </header>
            <div className="bg-[#0D1117]/50 border border-gray-800 rounded-xl p-4 sm:p-8" style={{ height: '500px' }}>
                <ResponsiveBar
                    data={data}
                    keys={['copies']}
                    indexBy="week"
                    margin={{ top: 20, right: 20, bottom: 80, left: 60 }}
                    padding={0.4}
                    valueScale={{ type: 'linear' }}
                    indexScale={{ type: 'band', round: true }}
                    colors={['#F38020']} // Your brand orange
                    borderColor={{ from: 'color', modifiers: [['darker', 1.6]] }}
                    axisTop={null}
                    axisRight={null}
                    axisBottom={{
                        tickSize: 5,
                        tickPadding: 5,
                        tickRotation: -45,
                        legend: 'Week Start Date',
                        legendPosition: 'middle',
                        legendOffset: 60,
                    }}
                    axisLeft={{
                        tickSize: 5,
                        tickPadding: 5,
                        tickRotation: 0,
                        legend: 'Total Copies',
                        legendPosition: 'middle',
                        legendOffset: -45,
                    }}
                    enableLabel={false}
                    enableGridY={true}
                    theme={chartTheme}
                    tooltip={CustomTooltip}
                    animate={true}
                    motionConfig="gentle"
                />
            </div>
        </div>
    );
};

export default ChartsPage;
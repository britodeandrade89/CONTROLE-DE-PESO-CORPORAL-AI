
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { Record as ClientRecord } from '../types';

interface EvolutionChartProps {
    records: ClientRecord[];
}

const EvolutionChart: React.FC<EvolutionChartProps> = ({ records }) => {
    const data = records.map(r => ({
        name: new Date(r.date).toLocaleDateString('pt-BR', { timeZone: 'UTC' }),
        'Peso (Kg)': r.peso,
    }));

    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart
                data={data}
                margin={{
                    top: 5,
                    right: 20,
                    left: -10,
                    bottom: 5,
                }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} domain={['dataMin - 2', 'dataMax + 2']} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="Peso (Kg)" stroke="#556B2F" strokeWidth={2} activeDot={{ r: 8 }} dot={{ fill: '#556B2F' }} />
            </LineChart>
        </ResponsiveContainer>
    );
};

export default EvolutionChart;

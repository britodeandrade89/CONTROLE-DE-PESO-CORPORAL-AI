
import React from 'react';

interface MetricCardProps {
    label: string;
    value: string;
    children?: React.ReactNode;
}

const MetricCard: React.FC<MetricCardProps> = ({ label, value, children }) => {
    return (
        <div className="bg-white rounded-2xl shadow-sm p-4 flex flex-col items-center justify-center text-center transition-all duration-200 hover:shadow-md hover:-translate-y-1">
            <span className="text-sm text-gray-500">{label}</span>
            <span className="text-2xl font-bold text-[#556B2F]">{value}</span>
            {children}
        </div>
    );
};

export default MetricCard;

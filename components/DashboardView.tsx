import React from 'react';
import type { Client, Record as ClientRecord } from '../types';
import { calculateMetrics, calculateTMB, getImcClassification } from '../utils/calculations';
import EvolutionChart from './EvolutionChart';
import MetricCard from './MetricCard';

interface DashboardViewProps {
    client: Client;
    records: ClientRecord[];
    onBack: () => void;
    onAddRecord: () => void;
    onDeleteRecord: (recordId: number) => void;
}

const RecordsTable: React.FC<{ records: ClientRecord[], client: Client, onDelete: (id: number) => void }> = ({ records, client, onDelete }) => {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th className="px-6 py-3">Data</th>
                        <th className="px-6 py-3">Peso (Kg)</th>
                        <th className="px-6 py-3">Quadril (cm)</th>
                        <th className="px-6 py-3">IMC</th>
                        <th className="px-6 py-3">IAC</th>
                        <th className="px-6 py-3">Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {[...records].reverse().map(record => {
                        const { imc, iac } = calculateMetrics(record.peso, record.quadril, client);
                        return (
                            <tr key={record.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4">{new Date(record.date).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}</td>
                                <td className="px-6 py-4 font-medium">{record.peso.toFixed(1)}</td>
                                <td className="px-6 py-4">{record.quadril.toFixed(1)}</td>
                                <td className="px-6 py-4">{imc.toFixed(1)}</td>
                                <td className="px-6 py-4">{iac.toFixed(1)}</td>
                                <td className="px-6 py-4">
                                    <button className="text-red-500 hover:text-red-700" onClick={() => onDelete(record.id)}>
                                        <i className="fas fa-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

const DashboardView: React.FC<DashboardViewProps> = ({ client, records, onBack, onAddRecord, onDeleteRecord }) => {
    const latestRecord = records.length > 0 ? records[records.length - 1] : null;
    
    let metrics = { peso: 0, imc: 0, iac: 0, tmb: 0 };
    let imcClassification: { classification: string; colorClass: string } | null = null;

    if (latestRecord && client) {
        const calculated = calculateMetrics(latestRecord.peso, latestRecord.quadril, client);
        const tmb = calculateTMB(latestRecord.peso, client);
        // FIX: The `calculated` object might not have a `peso` property, causing a type mismatch.
        // We ensure `peso` is always present in the `metrics` object.
        metrics = { peso: latestRecord.peso, ...calculated, tmb };
        imcClassification = getImcClassification(metrics.imc);
    }
    
    const handleDelete = (recordId: number) => {
        if (window.confirm('Tem certeza que deseja excluir este registro?')) {
            onDeleteRecord(recordId);
        }
    };

    return (
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
            <header className="flex flex-col md:flex-row justify-between md:items-center mb-6">
                <div>
                    <button onClick={onBack} className="text-sm text-[#556B2F] font-semibold hover:text-[#4A5D29] mb-2">
                        <i className="fas fa-arrow-left mr-2"></i> Voltar para Perfis
                    </button>
                    <h1 className="text-3xl font-bold text-gray-800">{client.name}</h1>
                    <p className="text-gray-500">Painel de acompanhamento de progresso.</p>
                </div>
                <button onClick={onAddRecord} className="bg-[#556B2F] hover:bg-[#4A5D29] text-white font-bold py-2 px-4 rounded-lg shadow-md transition-colors duration-200 mt-4 md:mt-0">
                    <i className="fas fa-plus mr-2"></i> Novo Registro
                </button>
            </header>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <MetricCard label="Peso Atual" value={latestRecord ? `${metrics.peso.toFixed(1)} Kg` : '- Kg'} />
                <MetricCard label="IMC" value={latestRecord ? metrics.imc.toFixed(1) : '-'}>
                    {imcClassification && <span className={`text-xs font-semibold px-2 py-0.5 rounded-full mt-1 ${imcClassification.colorClass}`}>{imcClassification.classification}</span>}
                </MetricCard>
                <MetricCard label="IAC" value={latestRecord ? metrics.iac.toFixed(1) : '-'} />
                <MetricCard label="TMB (Estimada)" value={latestRecord ? `${metrics.tmb.toFixed(0)} Kcal` : '- Kcal'} />
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
                <h2 className="text-xl font-bold text-gray-700 mb-4">Gráfico de Evolução do Peso</h2>
                <div className="relative h-[45vh] w-full">
                    <EvolutionChart records={records} />
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-700 mb-4">Histórico de Registros</h2>
                {records.length > 0 ? (
                    <RecordsTable records={records} client={client} onDelete={handleDelete} />
                ) : (
                    <div className="text-center py-10">
                        <p className="text-gray-500">Nenhum registro encontrado. Adicione a primeira avaliação!</p>
                    </div>
                )}
            </div>

            <footer className="text-center text-xs text-gray-400 mt-8">
                <p>Classificação de IMC baseada nas diretrizes da Organização Mundial da Saúde (OMS).</p>
            </footer>
        </div>
    );
};

export default DashboardView;
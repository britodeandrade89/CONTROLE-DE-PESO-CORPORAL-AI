
import React, { useState, useEffect } from 'react';
import type { Record as ClientRecord } from '../types';

interface RecordModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (record: Omit<ClientRecord, 'id' | 'clientId'>) => void;
}

const RecordModal: React.FC<RecordModalProps> = ({ isOpen, onClose, onSave }) => {
    const [date, setDate] = useState('');
    const [peso, setPeso] = useState('');
    const [quadril, setQuadril] = useState('');

    useEffect(() => {
        if (isOpen) {
            const today = new Date().toISOString().split('T')[0];
            setDate(today);
        } else {
            // Reset form when closed
            setDate('');
            setPeso('');
            setQuadril('');
        }
    }, [isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!date || !peso || !quadril) return;
        
        onSave({
            date,
            peso: parseFloat(peso),
            quadril: parseFloat(quadril)
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 transition-opacity duration-300 ease-in-out opacity-100">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 transform transition-transform duration-300 ease-in-out scale-100">
                <h3 className="text-xl font-bold mb-4 text-gray-800">Adicionar Registro</h3>
                <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="recordDate" className="block text-sm font-medium text-gray-700">Data</label>
                            <input type="date" id="recordDate" value={date} onChange={e => setDate(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" required />
                        </div>
                        <div>
                            <label htmlFor="recordPeso" className="block text-sm font-medium text-gray-700">Peso Corporal (Kg)</label>
                            <input type="number" step="0.1" id="recordPeso" value={peso} onChange={e => setPeso(e.target.value)} placeholder="Ex: 85.5" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" required />
                        </div>
                        <div>
                            <label htmlFor="recordQuadril" className="block text-sm font-medium text-gray-700">Circunf. do Quadril (cm)</label>
                            <input type="number" step="0.1" id="recordQuadril" value={quadril} onChange={e => setQuadril(e.target.value)} placeholder="Ex: 110.2" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" required />
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end space-x-3">
                        <button type="button" onClick={onClose} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg transition-colors">Cancelar</button>
                        <button type="submit" className="bg-[#556B2F] hover:bg-[#4A5D29] text-white font-bold py-2 px-4 rounded-lg transition-colors">Salvar Registro</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RecordModal;

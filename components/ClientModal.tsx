import React, { useState } from 'react';
import type { Client } from '../types';

interface ClientModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (client: Omit<Client, 'id'>) => void;
}

const ClientModal: React.FC<ClientModalProps> = ({ isOpen, onClose, onSave }) => {
    const [name, setName] = useState('');
    const [height, setHeight] = useState('');
    const [birthdate, setBirthdate] = useState('');
    const [gender, setGender] = useState<'male' | 'female'>('male');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !height || !birthdate || !gender) return;
        
        onSave({
            name,
            height: parseInt(height, 10),
            birthdate,
            gender
        });
        // Reset form
        setName('');
        setHeight('');
        setBirthdate('');
        setGender('male');
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 transition-opacity duration-300 ease-in-out opacity-100">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 transform transition-transform duration-300 ease-in-out scale-100">
                <h3 className="text-xl font-bold mb-4 text-gray-800">Adicionar Novo Perfil</h3>
                <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="clientName" className="block text-sm font-medium text-gray-700">Nome Completo</label>
                            <input type="text" id="clientName" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" required />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="clientHeight" className="block text-sm font-medium text-gray-700">Altura (cm)</label>
                                <input type="number" id="clientHeight" value={height} onChange={e => setHeight(e.target.value)} placeholder="Ex: 175" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" required />
                            </div>
                            <div>
                                <label htmlFor="clientBirthdate" className="block text-sm font-medium text-gray-700">Data de Nasc.</label>
                                <input type="date" id="clientBirthdate" value={birthdate} onChange={e => setBirthdate(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" required />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="clientGender" className="block text-sm font-medium text-gray-700">Gênero</label>
                            <select id="clientGender" value={gender} onChange={e => setGender(e.target.value as 'male' | 'female')} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500" required>
                                <option value="male">Masculino</option>
                                <option value="female">Feminino</option>
                            </select>
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end space-x-3">
                        <button type="button" onClick={onClose} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg transition-colors">Cancelar</button>
                        <button type="submit" className="bg-[#556B2F] hover:bg-[#4A5D29] text-white font-bold py-2 px-4 rounded-lg transition-colors">Salvar Perfil</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ClientModal;
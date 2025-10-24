import React from 'react';
import type { Client } from '../types';

interface ClientSelectionViewProps {
    clients: Client[];
    onSelectClient: (client: Client) => void;
    onAddClient: () => void;
    canInstall: boolean;
    onInstall: () => void;
}

const ClientCard: React.FC<{ client: Client, onSelect: () => void }> = ({ client, onSelect }) => (
    <div 
        className="card p-6 text-center cursor-pointer bg-white rounded-2xl shadow-sm hover:transform hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
        onClick={onSelect}
    >
        <i className="fas fa-user-circle text-4xl text-gray-400 mb-3"></i>
        <h3 className="font-bold text-lg text-gray-800">{client.name}</h3>
    </div>
);

const ClientSelectionView: React.FC<ClientSelectionViewProps> = ({ clients, onSelectClient, onAddClient, canInstall, onInstall }) => {
    return (
        <div className="relative min-h-screen">
            {canInstall && (
                 <button onClick={onInstall} className="absolute top-4 right-4 bg-white text-[#556B2F] py-2 px-4 rounded-lg shadow-md hover:bg-gray-50 text-sm font-semibold z-10">
                    <i className="fas fa-download mr-2"></i> Instalar App
                </button>
            )}
            <div className="max-w-4xl mx-auto p-4 md:p-8">
                <header className="text-center mb-8 pt-8 md:pt-0">
                    <i className="fas fa-chart-line text-5xl text-[#556B2F] mb-2"></i>
                    <h1 className="text-4xl font-extrabold text-gray-800">Controle de Peso Corporal</h1>
                    <p className="text-gray-500 mt-2">Selecione um perfil ou adicione um novo para começar.</p>
                </header>
                
                {clients.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {clients.map(client => (
                            <ClientCard key={client.id} client={client} onSelect={() => onSelectClient(client)} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 px-6 bg-white rounded-2xl shadow-sm mt-6">
                        <i className="fas fa-users text-5xl text-gray-300 mb-4"></i>
                        <h3 className="text-xl font-bold text-gray-700">Nenhum perfil cadastrado</h3>
                        <p className="text-gray-500 mt-2">Clique no botão abaixo para adicionar seu primeiro perfil e começar a acompanhar a evolução.</p>
                    </div>
                )}

                <footer className="text-center mt-12">
                    <button onClick={onAddClient} className="bg-[#556B2F] hover:bg-[#4A5D29] text-white font-bold py-3 px-6 rounded-lg shadow-md transition-colors duration-200">
                        <i className="fas fa-plus mr-2"></i> Adicionar Novo Perfil
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default ClientSelectionView;
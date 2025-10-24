
import React, { useState, useEffect, useCallback } from 'react';
import type { Client, Record as ClientRecord } from './types';
import { dbService } from './services/db';
import ClientSelectionView from './components/ClientSelectionView';
import DashboardView from './components/DashboardView';
import ClientModal from './components/ClientModal';
import RecordModal from './components/RecordModal';
import { usePWAInstall } from './hooks/usePWAInstall';

const App: React.FC = () => {
    const [clients, setClients] = useState<Client[]>([]);
    const [selectedClient, setSelectedClient] = useState<Client | null>(null);
    const [records, setRecords] = useState<ClientRecord[]>([]);
    const [isClientModalOpen, setClientModalOpen] = useState(false);
    const [isRecordModalOpen, setRecordModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const { canInstall, triggerInstall } = usePWAInstall();

    useEffect(() => {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then(registration => console.log('Service Worker registered with scope:', registration.scope))
                    .catch(error => console.log('Service Worker registration failed:', error));
            });
        }
    }, []);

    const fetchClients = useCallback(async () => {
        setIsLoading(true);
        try {
            const allClients = await dbService.getAllClients();
            setClients(allClients);
        } catch (error) {
            console.error("Failed to fetch clients:", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const fetchRecords = useCallback(async (clientId: number) => {
        setIsLoading(true);
        try {
            const clientRecords = await dbService.getRecordsByClientId(clientId);
            setRecords(clientRecords.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
        } catch (error) {
            console.error("Failed to fetch records:", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchClients();
    }, [fetchClients]);

    useEffect(() => {
        if (selectedClient?.id) {
            fetchRecords(selectedClient.id);
        } else {
            setRecords([]);
        }
    }, [selectedClient, fetchRecords]);

    const handleSelectClient = (client: Client) => {
        setSelectedClient(client);
    };

    const handleBackToClients = () => {
        setSelectedClient(null);
    };

    const handleSaveClient = async (client: Omit<Client, 'id'>) => {
        await dbService.addClient(client);
        setClientModalOpen(false);
        fetchClients();
    };

    const handleSaveRecord = async (record: Omit<ClientRecord, 'id' | 'clientId'>) => {
        if (selectedClient?.id) {
            await dbService.addRecord({ ...record, clientId: selectedClient.id });
            setRecordModalOpen(false);
            fetchRecords(selectedClient.id);
        }
    };
    
    const handleDeleteRecord = async (recordId: number) => {
        if (selectedClient?.id) {
            await dbService.deleteRecord(recordId);
            fetchRecords(selectedClient.id);
        }
    }

    if (isLoading && !selectedClient && clients.length === 0) {
        return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    }

    return (
        <>
            {selectedClient ? (
                <DashboardView 
                    client={selectedClient} 
                    records={records}
                    onBack={handleBackToClients} 
                    onAddRecord={() => setRecordModalOpen(true)}
                    onDeleteRecord={handleDeleteRecord}
                />
            ) : (
                <ClientSelectionView 
                    clients={clients} 
                    onSelectClient={handleSelectClient} 
                    onAddClient={() => setClientModalOpen(true)}
                    canInstall={canInstall}
                    onInstall={triggerInstall}
                />
            )}
            
            <ClientModal 
                isOpen={isClientModalOpen}
                onClose={() => setClientModalOpen(false)}
                onSave={handleSaveClient}
            />

            <RecordModal
                isOpen={isRecordModalOpen}
                onClose={() => setRecordModalOpen(false)}
                onSave={handleSaveRecord}
            />
        </>
    );
};

export default App;

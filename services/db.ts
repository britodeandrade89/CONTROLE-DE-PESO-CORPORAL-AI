
import type { Client, Record as ClientRecord } from '../types';

const DB_NAME = 'EvolutionAppDB';
const DB_VERSION = 1;
const CLIENTS_STORE = 'clients';
const RECORDS_STORE = 'records';

class DBService {
    private db: IDBDatabase | null = null;

    private async openDB(): Promise<IDBDatabase> {
        if (this.db) {
            return this.db;
        }

        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onupgradeneeded = (event) => {
                const db = (event.target as IDBOpenDBRequest).result;
                if (!db.objectStoreNames.contains(CLIENTS_STORE)) {
                    db.createObjectStore(CLIENTS_STORE, { keyPath: 'id', autoIncrement: true });
                }
                if (!db.objectStoreNames.contains(RECORDS_STORE)) {
                    const store = db.createObjectStore(RECORDS_STORE, { keyPath: 'id', autoIncrement: true });
                    store.createIndex('clientId', 'clientId', { unique: false });
                }
            };

            request.onsuccess = (event) => {
                this.db = (event.target as IDBOpenDBRequest).result;
                resolve(this.db);
            };

            request.onerror = (event) => {
                reject((event.target as IDBOpenDBRequest).error);
            };
        });
    }

    private async getStore(storeName: string, mode: IDBTransactionMode): Promise<IDBObjectStore> {
        const db = await this.openDB();
        return db.transaction(storeName, mode).objectStore(storeName);
    }
    
    public async getAllClients(): Promise<Client[]> {
        const store = await this.getStore(CLIENTS_STORE, 'readonly');
        const request = store.getAll();
        return new Promise((resolve, reject) => {
            request.onsuccess = () => resolve(request.result as Client[]);
            request.onerror = () => reject(request.error);
        });
    }

    public async addClient(client: Omit<Client, 'id'>): Promise<number> {
        const store = await this.getStore(CLIENTS_STORE, 'readwrite');
        const request = store.add(client);
        return new Promise((resolve, reject) => {
            request.onsuccess = () => resolve(request.result as number);
            request.onerror = () => reject(request.error);
        });
    }

    public async getRecordsByClientId(clientId: number): Promise<ClientRecord[]> {
        const store = await this.getStore(RECORDS_STORE, 'readonly');
        const index = store.index('clientId');
        const request = index.getAll(clientId);
        return new Promise((resolve, reject) => {
            request.onsuccess = () => resolve(request.result as ClientRecord[]);
            request.onerror = () => reject(request.error);
        });
    }

    public async addRecord(record: Omit<ClientRecord, 'id'>): Promise<number> {
        const store = await this.getStore(RECORDS_STORE, 'readwrite');
        const request = store.add(record);
        return new Promise((resolve, reject) => {
            request.onsuccess = () => resolve(request.result as number);
            request.onerror = () => reject(request.error);
        });
    }
    
    public async deleteRecord(recordId: number): Promise<void> {
        const store = await this.getStore(RECORDS_STORE, 'readwrite');
        const request = store.delete(recordId);
        return new Promise((resolve, reject) => {
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }
}

export const dbService = new DBService();

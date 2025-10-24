
import type { Client } from '../types';

export const calculateMetrics = (peso: number, quadril: number, client: Client) => {
    if (!client || !client.height) return { imc: 0, iac: 0 };
    const heightM = client.height / 100;
    const imc = peso / (heightM * heightM);
    const iac = (quadril / (heightM * Math.sqrt(heightM))) - 18;
    return { peso, imc, iac };
};

export const calculateTMB = (peso: number, client: Client) => {
    if (!client || !client.height || !client.birthdate || !client.gender) return 0;
    const { height, birthdate, gender } = client;
    const age = new Date().getFullYear() - new Date(birthdate).getFullYear();
    if (gender === 'male') {
        return 66 + (13.7 * peso) + (5 * height) - (6.8 * age);
    }
    return 655 + (9.6 * peso) + (1.8 * height) - (4.7 * age);
};

export const getImcClassification = (imc: number): { classification: string, colorClass: string } => {
    if (imc < 18.5) return { classification: 'Abaixo do Peso', colorClass: 'bg-blue-100 text-blue-800' };
    if (imc <= 24.9) return { classification: 'Normal', colorClass: 'bg-green-100 text-green-800' };
    if (imc <= 29.9) return { classification: 'Sobrepeso', colorClass: 'bg-yellow-100 text-yellow-800' };
    if (imc <= 32.9) return { classification: 'Obesidade Grau I', colorClass: 'bg-orange-100 text-orange-800' };
    if (imc <= 35.9) return { classification: 'Obesidade Grau II', colorClass: 'bg-red-100 text-red-800' };
    if (imc <= 39.9) return { classification: 'Obesidade Grau III', colorClass: 'bg-red-200 text-red-900' };
    if (imc >= 40) return { classification: 'Obesidade Mórbida', colorClass: 'bg-gray-800 text-white' };
    return { classification: '', colorClass: 'hidden' };
};


export interface Client {
  id: number;
  name: string;
  height: number; // in cm
  birthdate: string; // YYYY-MM-DD
  gender: 'male' | 'female';
}

export interface Record {
  id: number;
  clientId: number;
  date: string; // YYYY-MM-DD
  peso: number; // in kg
  quadril: number; // in cm
}

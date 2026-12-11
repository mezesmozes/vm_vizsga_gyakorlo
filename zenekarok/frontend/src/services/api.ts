import { Zenekar, UjZenekar, Stilus } from '../types';

const API_BASE_URL = 'http://localhost:3000/api';

export async function getZenekarok(): Promise<Zenekar[]> {
  const response = await fetch(`${API_BASE_URL}/zenekar`);
  if (!response.ok) {
    throw new Error('Nem sikerült betölteni a zenekarok adatait.');
  }
  return await response.json();
}

export async function getStilusok(): Promise<Stilus[]> {
  const response = await fetch(`${API_BASE_URL}/stilus`);
  if (!response.ok) {
    throw new Error('Nem sikerült betölteni a zenei stílusokat.');
  }
  return await response.json();
}

export async function addZenekar(ujZenekar: UjZenekar): Promise<{ id: number }> {
  const response = await fetch(`${API_BASE_URL}/ujzenekar`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(ujZenekar),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Hiba történt az új zenekar rögzítésekor.');
  }

  return await response.json();
}
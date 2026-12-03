const BASE_URL = 'http://localhost:3000';

export async function getBolygok() {
  const response = await fetch(`${BASE_URL}/bolygok`);
  if (!response.ok) {
    throw new Error('Nem sikerült lekérdezni a bolygók adatait a szerverről.');
  }
  return response.json();
}

export async function getTipusok() {
  const response = await fetch(`${BASE_URL}/tipusok`);
  if (!response.ok) {
    throw new Error('Nem sikerült lekérdezni a bolygó típusokat.');
  }
  return response.json();
}

export async function addBolygo(adat) {
  const response = await fetch(`${BASE_URL}/api/ujbolygo`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(adat),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Hiba történt az új bolygó rögzítésekor!');
  }
  return data;
}

export async function deleteBolygo(id) {
  const response = await fetch(`${BASE_URL}/api/torles`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bolygo_id: id }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || data.error || 'Sikertelen törlés!');
  }
  return data;
}
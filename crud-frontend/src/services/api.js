// API Service
const API_URL = 'http://localhost:5000/api/countries';

async function handleResponse(response) {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Error en la solicitud');
  }
  return response.json();
}

export const getCountries = async () => {
  try {
    const response = await fetch(API_URL);
    return handleResponse(response);
  } catch (error) {
    console.error('Error al obtener los países:', error);
    throw error;
  }
};

export const getCountry = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    return handleResponse(response);
  } catch (error) {
    console.error('Error al obtener el país:', error);
    throw error;
  }
};

export const createCountry = async (country) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(country),
    });
    return handleResponse(response);
  } catch (error) {
    console.error('Error al crear el país:', error);
    throw error;
  }
};

export const updateCountry = async (id, country) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(country),
    });
    return handleResponse(response);
  } catch (error) {
    console.error('Error al actualizar el país:', error);
    throw error;
  }
};

export const deleteCountry = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });
    return handleResponse(response);
  } catch (error) {
    console.error('Error al eliminar el país:', error);
    throw error;
  }
};

// CountryList Component
import { getCountries, deleteCountry } from '../services/api.js';
import { CountryForm } from './CountryForm.js';
import { CountryItem } from './CountryItem.js';

let countries = [];
let editingId = null;

async function fetchCountries() {
  const countriesContainer = document.querySelector('.countries');
  countriesContainer.innerHTML = '<p>Cargando países...</p>';
  
  try {
    countries = await getCountries();
    renderCountries();
  } catch (error) {
    countriesContainer.innerHTML = `<div class="error">Error al cargar los países: ${error.message}</div>`;
  }
}

function renderCountries() {
  const countriesContainer = document.querySelector('.countries');
  
  if (countries.length === 0) {
    countriesContainer.innerHTML = '<p>No hay países registrados.</p>';
    return;
  }
  
  countriesContainer.innerHTML = countries.map(country => 
    editingId === country.id 
      ? `<div class="edit-form">
           <h3>Editar País</h3>
           ${CountryForm({ country, onSubmitSuccess: handleFormSubmit })}
         </div>`
      : CountryItem({ country })
  ).join('');
}

function renderNewCountryForm() {
  const newCountryContainer = document.querySelector('.new-country');
  if (!editingId) {
    newCountryContainer.innerHTML = `
      <h3>Agregar Nuevo País</h3>
      ${CountryForm({ onSubmitSuccess: handleFormSubmit })}
    `;
  } else {
    newCountryContainer.innerHTML = '';
  }
}

async function handleFormSubmit() {
  editingId = null;
  await fetchCountries();
  renderNewCountryForm();
}

window.handleEditClick = (id) => {
  editingId = editingId === id ? null : id;
  renderCountries();
  renderNewCountryForm();
};

window.handleDeleteClick = async (id) => {
  if (window.confirm('¿Estás seguro de que quieres eliminar este país?')) {
    try {
      await deleteCountry(id);
      countries = countries.filter(c => c.id !== id);
      renderCountries();
    } catch (error) {
      alert('Error al eliminar el país: ' + error.message);
    }
  }
};

window.handleFormSubmit = handleFormSubmit;

export function CountryList() {
  fetchCountries();
  renderNewCountryForm();
  
  return `
    <div class="country-list">
      <h2>Lista de Países</h2>
      <div class="new-country"></div>
      <div class="countries"></div>
    </div>
  `;
}

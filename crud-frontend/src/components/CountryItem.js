// CountryItem Component
export function CountryItem({ country, onDelete, onEdit }) {
  return `
    <div class="country-item">
      <div class="country-info">
        <h3>${country.name}</h3>
        <p><strong>Capital:</strong> ${country.capital || 'No especificada'}</p>
        <p><strong>Moneda:</strong> ${country.currency || 'No especificada'}</p>
      </div>
      <div class="country-actions">
        <button class="edit-btn" onclick="handleEditClick(${country.id})">Editar</button>
        <button class="delete-btn" onclick="handleDeleteClick(${country.id})">Eliminar</button>
      </div>
    </div>
  `;
}

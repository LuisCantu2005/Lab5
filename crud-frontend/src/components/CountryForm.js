// CountryForm Component
export function CountryForm({ country, onSubmitSuccess, onCancel }) {
  const formData = {
    name: country?.name || '',
    capital: country?.capital || '',
    currency: country?.currency || '',
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formElements = e.target.elements;
    const name = formElements.name.value.trim();
    const capital = formElements.capital.value.trim();
    const currency = formElements.currency.value.trim();

    if (!name) {
      alert('El nombre del país es obligatorio');
      return;
    }

    formElements.submit.disabled = true;

    try {
      const { createCountry, updateCountry } = await import('../services/api.js');
      
      if (country) {
        await updateCountry(country.id, { name, capital, currency });
      } else {
        await createCountry({ name, capital, currency });
      }
      
      if (onSubmitSuccess) onSubmitSuccess();
      e.target.reset();
    } catch (error) {
      alert('Error al guardar el país: ' + error.message);
    } finally {
      formElements.submit.disabled = false;
    }
  };

  return `
    <form onsubmit="handleFormSubmit(event)" class="country-form">
      <div class="form-group">
        <label for="name">Nombre*:</label>
        <input type="text" id="name" name="name" value="${formData.name}" required />
      </div>
      <div class="form-group">
        <label for="capital">Capital:</label>
        <input type="text" id="capital" name="capital" value="${formData.capital}" />
      </div>
      <div class="form-group">
        <label for="currency">Moneda:</label>
        <input type="text" id="currency" name="currency" value="${formData.currency}" />
      </div>
      <div class="form-actions">
        <button type="submit" name="submit">
          ${country ? 'Actualizar' : 'Crear'}
        </button>
        ${onCancel ? '<button type="button" onclick="handleCancel()">Cancelar</button>' : ''}
      </div>
    </form>
  `;
}

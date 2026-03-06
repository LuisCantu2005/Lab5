// Main App Component
import { CountryList } from './components/CountryList.js';

function App() {
  const app = document.getElementById('root');
  
  app.innerHTML = `
    <div class="App">
      <header class="App-header">
        <h1>Administrador de Países</h1>
      </header>
      <main>
        <div id="country-list"></div>
      </main>
      <footer>
        <p>CRUD de Países © 2026</p>
      </footer>
    </div>
  `;
  
  const countryListContainer = document.getElementById('country-list');
  countryListContainer.innerHTML = CountryList();
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', App);

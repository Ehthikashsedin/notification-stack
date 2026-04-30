import { useState } from 'react';
import { NotificationList } from './components/NotificationList';
import { useDebounce } from './hooks/useDebounce';
import { useFetch } from './hooks/useFetch';
import './index.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const { results, isLoading, error } = useFetch(debouncedSearchTerm);

  return (
    <div className="app-container">
      <h1>Notifications</h1>

      <div className="search-container" style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search by name, message, or type (e.g., 'error')..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            padding: '10px',
            boxSizing: 'border-box',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
        />
      </div>

      {/* UI States */}
      {isLoading && <div style={{ textAlign: 'center', padding: '20px', fontStyle: 'italic' }}>Loading results...</div>}

      {error && <div style={{ textAlign: 'center', padding: '20px', color: 'red' }}>Error: {error}</div>}

      {!isLoading && !error && results.length === 0 && (
        <div style={{ textAlign: 'center', padding: '20px', color: '#666', border: '1px dashed #ccc' }}>
          No results found for "{debouncedSearchTerm}"
        </div>
      )}

      {!isLoading && !error && results.length > 0 && (
        <NotificationList notifications={results} />
      )}
    </div>
  );
}

export default App;

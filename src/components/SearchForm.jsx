function SearchForm() {
  return (
    <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
      <input 
        type="text" 
        placeholder="Search recipes..." 
        style={{ padding: '8px', flex: '1', maxWidth: '300px' }}
      />
      <button style={{ padding: '8px 16px', cursor: 'pointer' }}>Search</button>
    </div>
  );
}

export default SearchForm;
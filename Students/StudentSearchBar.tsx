import React, { useState } from 'react';

const StudentSearchBar = ({ onSearch }: { onSearch: (query: string) => void }) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onSearch(query);
  };

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Tìm kiếm học viên theo mã/tên"
      />
      <button onClick={handleSearch}>Tìm kiếm</button>
    </div>
  );
};

export default StudentSearchBar;

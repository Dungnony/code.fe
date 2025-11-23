import React from 'react';

const StudentFilter = ({ onFilter }: { onFilter: (filter: { hometown: string, province: string }) => void }) => {
  const [hometown, setHometown] = React.useState('');
  const [province, setProvince] = React.useState('');

  const handleFilter = () => {
    onFilter({ hometown, province });
  };

  return (
    <div>
      <input
        type="text"
        value={hometown}
        onChange={(e) => setHometown(e.target.value)}
        placeholder="Lọc theo quê quán"
      />
      <input
        type="text"
        value={province}
        onChange={(e) => setProvince(e.target.value)}
        placeholder="Lọc theo tỉnh"
      />
      <button onClick={handleFilter}>Lọc</button>
    </div>
  );
};

export default StudentFilter;

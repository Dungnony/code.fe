import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useStatistics } from '../../hooks/useStatistics';

const StudentByHometownChart: React.FC = () => {
	const { studentByHometown } = useStatistics();

	if (!studentByHometown || !studentByHometown.length) {
		return <div className="empty">Không có dữ liệu</div>;
	}

	const top = [...studentByHometown].sort((a, b) => b.value - a.value).slice(0, 8);

	const data = top.map((t) => ({ name: t.name, value: t.value }));

	return (
		<div className="hometown-chart" style={{ width: '100%', height: 300 }}>
			<ResponsiveContainer>
				<BarChart layout="vertical" data={data} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
					<CartesianGrid strokeDasharray="3 3" />
					<XAxis type="number" />
					<YAxis dataKey="name" type="category" width={120} />
					<Tooltip />
					<Bar dataKey="value" name="Số lượng" fill="#8884d8" />
				</BarChart>
			</ResponsiveContainer>
		</div>
	);
};

export default StudentByHometownChart;


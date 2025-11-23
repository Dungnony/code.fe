import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import { useStatistics } from '../../hooks/useStatistics';

const CourseYearlyStatsChart: React.FC = () => {
	const { courseYearlyStats } = useStatistics();

	if (!courseYearlyStats || !courseYearlyStats.length) {
		return <div className="empty">Không có dữ liệu</div>;
	}

	const data = [...courseYearlyStats]
		.sort((a, b) => a.year - b.year)
		.map((d) => ({ year: String(d.year), courses: d.courses, students: d.students, pass: d.pass, fail: d.fail }));

	return (
		<div className="course-yearly-chart" style={{ width: '100%', height: 300 }}>
			<ResponsiveContainer>
				<BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
					<CartesianGrid strokeDasharray="3 3" />
					<XAxis dataKey="year" />
					<YAxis />
					<Tooltip />
					<Legend />
					<Bar dataKey="students" name="Học viên" fill="#8884d8" />
					<Bar dataKey="courses" name="Khóa học" fill="#82ca9d" />
				</BarChart>
			</ResponsiveContainer>
		</div>
	);
};

export default CourseYearlyStatsChart;


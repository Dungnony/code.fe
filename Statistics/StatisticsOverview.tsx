import React from 'react';
import { useStatistics } from '../../hooks/useStatistics';
import CourseYearlyStatsChart from './CourseYearlyStatsChart';
import StudentByHometownChart from './StudentByHometownChart';
import './statistics.scss';

const StatCard: React.FC<{ title: string; value: React.ReactNode }> = ({ title, value }) => (
	<div className="stat-card">
		<div className="stat-card-title">{title}</div>
		<div className="stat-card-value">{value}</div>
	</div>
);

const StatisticsOverview: React.FC = () => {
	const { totalStudents, totalCourses, passRate, certificates } = useStatistics();

	return (
		<section className="statistics-overview">
			<div className="stats-row">
				<StatCard title="Học viên" value={totalStudents} />
				<StatCard title="Khóa học" value={totalCourses} />
				<StatCard title="Tỉ lệ đỗ" value={`${Math.round(passRate)}%`} />
				<StatCard title="Chứng chỉ" value={certificates.length} />
			</div>

			<div className="stats-breakdown">
				<div className="breakdown-left">
					<h3>Học viên theo nơi sinh</h3>
					<StudentByHometownChart />
				</div>
				<div className="breakdown-right">
					<h3>Khóa học theo năm</h3>
					<CourseYearlyStatsChart />
				</div>
			</div>
		</section>
	);
};

export default StatisticsOverview;


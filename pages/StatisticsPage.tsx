import React from 'react';
import StatisticsOverview from '../components/Statistics/StatisticsOverview';
import CourseYearlyStatsChart from '../components/Statistics/CourseYearlyStatsChart';
import StudentByHometownChart from '../components/Statistics/StudentByHometownChart';

const StatisticsPage: React.FC = () => {
  return (
    <div className="statistics-page">
      <div className="page-header">
        <h1>Thống kê</h1>
      </div>

      <StatisticsOverview />

      <div className="statistics-grid">
        <div className="chart-container">
          <CourseYearlyStatsChart />
        </div>
        <div className="chart-container">
          <StudentByHometownChart />
        </div>
      </div>
    </div>
  );
};

export default StatisticsPage;

export interface StatisticsData {
  totalStudents: number;
  totalCourses: number;
  passRate: number;
  studentByHometown: Array<{ name: string; value: number }>;
  studentByProvince: Array<{ name: string; value: number }>;
  courseYearlyStats: Array<{
    year: number;
    courses: number;
    students: number;
    pass: number;
    fail: number;
  }>;
}

export interface ChartDataPoint {
  name: string;
  value: number;
}

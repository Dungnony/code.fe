let studentCounter = 1;
let courseCounter = 1;

const pad = (n: number, length = 4) => n.toString().padStart(length, '0');

export const generateStudentCode = () => {
  const year = new Date().getFullYear();
  return `STU-${year}-${pad(studentCounter++)}`;
};

export const generateCourseCode = () => {
  const year = new Date().getFullYear();
  return `CRS-${year}-${pad(courseCounter++)}`;
};


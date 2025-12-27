export const users = {
  student: {
    email: "rohith@gmail.com",
    password: "123456",
    name: "Rohith",
    courses: [
      { title: "React Basics", progress: 70 },
      { title: "JavaScript", progress: 50 }
    ]
  },

  trainer: {
    email: "sachin@gmail.com",
    password: "123456",
    name: "sachin",
    courses: ["React Basics", "Node.js"]
  },

  admin: {
    email: "admin@gamil.com",
    password: "123456",
    totalStudents: 120,
    totalTrainers: 8,
    totalCourses: 20
  }
};

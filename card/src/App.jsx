import React from 'react'
import Cards from './components/cards'
const App = () => {
  const arr = [
    {
      salary: "₹1200/hr",
      profilephoto: "https://randomuser.me/api/portraits/men/11.jpg",
      fullname: "Aarav Sharma",
      role: "Frontend Developer",
      skill1: "React.js",
      skill2: "JavaScript",
      skill3: "CSS",
      description: "Passionate frontend developer building responsive and interactive web applications."
    },
    {
      salary: "₹1800/hr",
      profilephoto: "https://randomuser.me/api/portraits/women/21.jpg",
      fullname: "Ishita Verma",
      role: "Backend Engineer",
      skill1: "Node.js",
      skill2: "Express.js",
      skill3: "MongoDB",
      description: "Experienced backend engineer developing scalable APIs and secure applications."
    },
    {
      salary: "₹2000/hr",
      profilephoto: "https://randomuser.me/api/portraits/men/31.jpg",
      fullname: "Rohan Mehta",
      role: "Full Stack Developer",
      skill1: "React",
      skill2: "Node.js",
      skill3: "PostgreSQL",
      description: "Full stack developer building complete and scalable web solutions."
    },
    {
      salary: "₹1000/hr",
      profilephoto: "https://randomuser.me/api/portraits/women/32.jpg",
      fullname: "Sneha Kapoor",
      role: "UI/UX Designer",
      skill1: "Figma",
      skill2: "Adobe XD",
      skill3: "User Research",
      description: "Creative designer crafting intuitive and visually appealing user interfaces."
    },
    {
      salary: "₹2200/hr",
      profilephoto: "https://randomuser.me/api/portraits/men/45.jpg",
      fullname: "Vikram Singh",
      role: "DevOps Engineer",
      skill1: "AWS",
      skill2: "Docker",
      skill3: "Kubernetes",
      description: "DevOps specialist automating deployments and managing cloud infrastructure."
    },
    {
      salary: "₹900/hr",
      profilephoto: "https://randomuser.me/api/portraits/women/50.jpg",
      fullname: "Priya Nair",
      role: "Data Analyst",
      skill1: "Python",
      skill2: "SQL",
      skill3: "Power BI",
      description: "Data analyst converting raw data into meaningful business insights."
    },
    {
      salary: "₹2500/hr",
      profilephoto: "https://randomuser.me/api/portraits/men/60.jpg",
      fullname: "Aditya Rao",
      role: "Machine Learning Engineer",
      skill1: "TensorFlow",
      skill2: "Python",
      skill3: "Deep Learning",
      description: "ML engineer building intelligent predictive and automation models."
    },
    {
      salary: "₹800/hr",
      profilephoto: "https://randomuser.me/api/portraits/women/65.jpg",
      fullname: "Kavya Iyer",
      role: "QA Engineer",
      skill1: "Selenium",
      skill2: "Automation Testing",
      skill3: "JUnit",
      description: "QA engineer ensuring software quality through rigorous testing."
    },
    {
      salary: "₹2100/hr",
      profilephoto: "https://randomuser.me/api/portraits/men/70.jpg",
      fullname: "Rahul Khanna",
      role: "Product Manager",
      skill1: "Agile",
      skill2: "Roadmapping",
      skill3: "Stakeholder Management",
      description: "Product manager leading teams to deliver impactful digital products."
    },
    {
      salary: "₹1100/hr",
      profilephoto: "https://randomuser.me/api/portraits/women/75.jpg",
      fullname: "Ananya Gupta",
      role: "Mobile App Developer",
      skill1: "Flutter",
      skill2: "Dart",
      skill3: "Firebase",
      description: "Mobile developer creating fast and scalable cross-platform applications."
    }
  ];



  return (
    <div className="parent">
      {arr.map((employee) => (
        <Cards 
          salary={employee.salary}
          profilephoto={employee.profilephoto}
          fullname={employee.fullname}
          role={employee.role}
          skill1={employee.skill1}
          skill2={employee.skill2}
          skill3={employee.skill3}
          description={employee.description}
        />
      ))}
    </div>
  )
}

export default App
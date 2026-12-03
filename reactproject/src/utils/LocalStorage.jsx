
  const employees = [
    {
      "id": 1,
      "email": "employee1@gmail.com",
      "password": "1",
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "title": "Design Homepage",
          "description": "Create a responsive homepage UI.",
          "date": "2026-12-04",
          "category": "Design"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "title": "Create Navbar",
          "description": "Develop a responsive navigation bar.",
          "date": "2026-12-02",
          "category": "Development"
        },
        {
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true,
          "title": "Submit Report",
          "description": "Submit the weekly project report.",
          "date": "2026-12-01",
          "category": "Documentation"
        }
      ]
    },
    {
      "id": 2,
      "email": "employee2@gmail.com",
      "password": "2",
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "title": "Build Login Page",
          "description": "Create login page with validation.",
          "date": "2026-12-05",
          "category": "Development"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "title": "Database Setup",
          "description": "Configure database tables.",
          "date": "2026-12-02",
          "category": "Database"
        },
        {
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true,
          "title": "API Integration",
          "description": "Integrate the authentication API.",
          "date": "2026-12-01",
          "category": "Backend"
        }
      ]
    },
    {
      "id": 3,
      "email": "employee3@gmail.com",
      "password": "3",
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "title": "Create Dashboard",
          "description": "Develop the employee dashboard.",
          "date": "2026-12-06",
          "category": "Development"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "title": "Fix CSS Issues",
          "description": "Resolve responsive layout problems.",
          "date": "2026-12-03",
          "category": "Bug Fix"
        },
        {
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true,
          "title": "Testing",
          "description": "Complete the assigned unit tests.",
          "date": "2026-12-01",
          "category": "Testing"
        }
      ]
    },
    {
      "id": 4,
      "email": "employee4@gmail.com",
      "password": "1",
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "title": "Develop Profile Page",
          "description": "Build user profile and edit functionality.",
          "date": "2026-12-05",
          "category": "Development"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "title": "Create Footer",
          "description": "Design and implement website footer.",
          "date": "2026-12-02",
          "category": "Design"
        },
        {
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true,
          "title": "Documentation",
          "description": "Write technical documentation.",
          "date": "2026-12-01",
          "category": "Documentation"
        }
      ]
    },
    {
      "id": 5,
      "email": "employee5@gmail.com",
      "password": "2",
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "title": "Implement Search",
          "description": "Add search functionality to the dashboard.",
          "date": "2026-12-07",
          "category": "Development"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "title": "Optimize Images",
          "description": "Improve image loading performance.",
          "date": "2026-12-03",
          "category": "Optimization"
        },
        {
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true,
          "title": "Deployment",
          "description": "Deploy the latest project build.",
          "date": "2026-12-01",
          "category": "Deployment"
        }
      ]
    }
  ]



  
  const admin =[ {
    "id": 1,
    "email": "admin@gmail.com",
    "password": "3"
  }
  ]

  export const setLocalStorage =()=>{
      localStorage.setItem('employees',JSON.stringify(employees))
      localStorage.setItem('admin',JSON.stringify(admin))
  }
    export const getLocalStorage =()=>{
     const employees = JSON.parse(localStorage.getItem('employees',employees))
      const admin = JSON.parse(localStorage.getItem('admin',admin))
  }
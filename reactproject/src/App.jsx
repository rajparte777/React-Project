import { useEffect,useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { setLocalStorage } from './utils/LocalStorage'

const App = () => {


  // useEffect(() => {
  //   setLocalStorage()  
  // }, )
  const [user, setUser] = useState('')

const loginHandling=(email,password)=>{
  if(email=="raj@gmail.com" && password==123){
    console.log("user enter");
    setUser("employee")
  }
  else if(email =="admin@gmail.com" && password==123){
    console.log("admin login");
    setUser("admin")
  }
  else{
    alert("invalid email and password")
  }
}

  return (
    <div>
      {!user 
       ?( <Login loginHandling={loginHandling} /> )
       : user === "employee" ? ( <EmployeeDashboard />) 
       : ( <AdminDashboard />)
       }
 
    </div>
  )
}

export default App
import React from 'react'
import DashboardHeader from '../Other/DashboardHeader'
import TaskNumber from '../Other/TaskNumber'
import EmployTask from '../Other/EmployTask'

const EmployeeDashboard = () => {
  return (
    <div className='bg-[#1c1c1c] h-screen text-white px-8'>
        <DashboardHeader/>
        <TaskNumber />
        <EmployTask />
    </div>
  )
}

export default EmployeeDashboard
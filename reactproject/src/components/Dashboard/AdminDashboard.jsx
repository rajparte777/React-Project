
import React from 'react'
import DashboardHeader from '../Other/DashboardHeader'
import TaskEnter from '../Other/TaskEnter'
import TaskDisplayAdminDB from '../Other/TaskDisplayAdminDB'

const AdminDashboard = () => {
  return (
    <div className='bg-[#111111] min-h-screen w-full text-white'>
      <DashboardHeader />
     <TaskEnter />
     <TaskDisplayAdminDB />
    </div>
  )
}

export default AdminDashboard

import React from 'react'

const DashboardHeader = () => {
  return (
    <div className=' text-white h-auto w-full px-5 py-5'>
        <div className='flex justify-between items-start px-5 py-4'>
            <h1 className='text-3xl font-bold'>Hello <br /> Raj 👋</h1>
            <button className='bg-red-600 text-xl text-white rounded-xl px-3 py-2'>Log Out</button>
        </div>
    </div>
  )
}

export default DashboardHeader
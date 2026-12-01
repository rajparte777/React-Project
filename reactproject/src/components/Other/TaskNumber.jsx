import React from 'react'

const TaskNumber = () => {
  return (
    <div className=' h-[150px]  w-full mt-2 my-5 flex items-center px-5 gap-3'>
        <div className='w-1/2 bg-red-400 rounded-xl h-[100px] my-5 py-3  px-10'>
            <h3 className='text-2xl font-bold'>0</h3>
            <h3 className='text-2xl font-medium'>New Task</h3>
        </div>
        <div className='w-1/2 bg-green-300 rounded-xl h-[100px] my-5 py-3  px-10'>
            <h3 className='text-2xl font-bold'>0</h3>
            <h3 className='text-2xl font-medium'>New Task</h3>
        </div>
        <div className='w-1/2 bg-yellow-300 rounded-xl h-[100px] my-5 py-3  px-10'>
            <h3 className='text-2xl font-bold'>0</h3>
            <h3 className='text-2xl font-medium'>New Task</h3>
        </div>
        <div className='w-1/2 bg-blue-400 rounded-xl h-[100px] my-5 py-3  px-10'>
            <h3 className='text-2xl font-bold'>0</h3>
            <h3 className='text-2xl font-medium'>New Task</h3>
        </div>

    </div>
  )
}

export default TaskNumber
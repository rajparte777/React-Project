import React from 'react'

const TaskEnter = () => {
  return (
    <div>
         <div className='bg-[#1c1c1c] text-white px-10 py-8 mx-5 rounded-xl'>
        <form action="" className='flex items-start gap-10'>

          <div className='flex flex-col gap-3 w-1/2 '>
            <h3>Task Title</h3>
            <input className='border border-gray-600 rounded-lg px-3 py-2' type="text" placeholder='Make a UI design' />

            <h3>Date</h3>
             <input   className='border border-gray-600 rounded-lg px-3 py-2'   type="date" />

            <h3>Assign to</h3>
            <input className='border border-gray-600 rounded-lg px-3 py-2' type="text" placeholder='Employee name' />

            <h3>Category</h3>
            <input  className='border border-gray-600 rounded-lg px-3 py-2'  type="text"  placeholder='Design, dev, etc'/>
          </div>

          <div className='flex flex-col gap-3 w-1/2'>
            
            <h3>Description</h3>
           <textarea   className='border border-gray-600 rounded-lg px-3 py-2 h-48 resize-none'  placeholder='Enter task description'
            ></textarea>

            <button   className='bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg py-3 px-5 transition-all duration-300'  type="submit"  >Create Task </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default TaskEnter
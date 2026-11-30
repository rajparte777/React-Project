import React from 'react'

const Login = () => {
  return (
    <div className='flex items-center justify-center h-screen w-screen bg-black'>
      <div className='border border-emerald-400/40 rounded-3xl px-12 py-12 bg-white/5 backdrop-blur-md w-96 '>
        <h1 className='text-white text-3xl font-bold text-center mb-6'>  Login </h1>

             <form className='flex flex-col gap-4'>
          <input className='border-2 border-emerald-200/40 rounded-xl text-lg py-3 px-4 text-white placeholder:text-gray-400 bg-transparent focus:outline-none focus:border-emerald-400' type='email' placeholder='Enter your email' />
          <input className='border-2 border-emerald-200/40 rounded-xl text-lg py-3 px-4 text-white placeholder:text-gray-400 bg-transparent focus:outline-none focus:border-emerald-400'  type='password'  placeholder='Enter Password' />

        <button  className="border-2 border-emerald-200/40 bg-emerald-500 hover:bg-blue-300 text-white font-semibold rounded-xl text-lg py-3 px-4 transition-all duration-300"  type="submit"> Login</button>

        </form>
      </div>
    </div>
  )
}

export default Login
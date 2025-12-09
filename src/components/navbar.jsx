import React from 'react'

const Navbar = () => {
  return(
    <div>
      <nav className='flex justify-between bg-indigo-800 text-white py-2'>
        <div className="logo">
          <span className='font-bold text-xl mx-9'>iTask</span>
        </div>
        <ul className="mx-9 flex gap-8">
          <li className='hover:font-bold transition-all duration-200 cursor-pointer'>Home</li>
          <li className='hover:font-bold transition-all duration-200 cursor-pointer'>Your Task</li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar

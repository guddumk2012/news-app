import { Link, useNavigate } from 'react-router-dom'
import { FaNewspaper } from 'react-icons/fa'
import { FiSearch, FiMoon, FiSun } from 'react-icons/fi'
import { useState, useEffect } from 'react'

const Navbar = () => {

  const [darkMode, setDarkMode] = useState(false)
  const [search, setSearch] = useState('')

  const navigate = useNavigate()

useEffect(() => {

  const savedTheme = localStorage.getItem('theme')

  if (savedTheme === 'dark') {
    setDarkMode(true)
    document.documentElement.classList.add('dark')
  }

}, [])

useEffect(() => {

  if (darkMode) {

    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')

  } else {

    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')

  }

}, [darkMode])

  const handleSearch = (e) => {
    e.preventDefault()

    if (search.trim() !== '') {
      navigate(`/search/${search}`)
    }
  }
   return (
    <nav className='bg-white dark:bg-black shadow-sm sticky top-0 z-50'>

      <div className='max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between'>

        <div className='flex items-center gap-3'>
          <FaNewspaper className='text-red-500 text-3xl' />

          <h1 className='text-2xl font-bold text-gray-800 dark:text-white'>
            NewsHub
          </h1>
        </div>

        <div className='hidden md:flex items-center gap-8 font-medium text-gray-700 dark:text-gray-200'>

          <Link to='/' className='hover:text-red-500'>
            Home
          </Link>

          <Link
            to='/category/technology'
            className='hover:text-red-500'
          >
            Technology
          </Link>

          <Link
            to='/category/science'
            className='hover:text-red-500'
          >
            Science
            </Link>

          <Link
            to='/category/sports'
            className='hover:text-red-500'
          >
            Sports
          </Link>

          <Link
            to='/category/business'
            className='hover:text-red-500'
          >
            Business
          </Link>

        </div>

        <div className='flex items-center gap-5'>
   <form
            onSubmit={handleSearch}
            className='hidden md:flex items-center bg-gray-100 dark:bg-gray-800 rounded-full px-3 py-2'
          >

            <input
              type='text'
              placeholder='Search news...'
              className='bg-transparent outline-none text-sm dark:text-white'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button>
              <FiSearch className='text-gray-600 dark:text-white' />
            </button>

          </form>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className='text-2xl text-gray-700 dark:text-white'
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>

        </div>

      </div>

    </nav>
     )
}

export default Navbar
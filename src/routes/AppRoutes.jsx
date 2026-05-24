import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from '../components/Navbar'
import Home from '../pages/Home'
import CategoryPage from '../pages/CategoryPage'
import SearchPage from '../pages/SearchPage'

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />

        <Route
          path='/category/:category'
          element={<CategoryPage />}
        />

        <Route
          path='/search/:query'
          element={<SearchPage />}
        />
      </Routes>
    </BrowserRouter>
  )
}
export default AppRoutes
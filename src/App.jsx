import './App.css'
import { BrowserRouter as Router, Route, Routes, useParams } from 'react-router-dom'
import NavMenu from './NavMenu'
import ProductDetail from './ProductDetail'

function ProductDetailWrapper() {
  const { id } = useParams()
  return <ProductDetail id={id} />
}

export default function App() {
  return (
    <Router>

      {/* The navigation menu is displayed on every page */}
      <NavMenu />
      {/* Define the routes */}
      <Routes>
        <Route path="/product/:id" element={<ProductDetailWrapper />} />
      </Routes>

    </Router>
  )
}


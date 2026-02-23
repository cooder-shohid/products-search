import React from 'react'
import {Data} from './products/Product'
import './App.css'


function App() {
 const [products, setProducts] = React.useState(Data)
 const [searchTerm, setSearchTerm] = React.useState('')
 
 const handleSearch = (event) => {
   setSearchTerm(event.target.value)
 }
 let filterOut =products.filter((product) => {
  return  product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
         product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
         product.description.toLowerCase().includes(searchTerm.toLowerCase())
 })

   
  return (
    <>
      <div className='container'>
        <div className='flex gap-10'>
          <h1 className='text-2xl font-bold pt-5'>Search Filter</h1>
        <div className='search'>
          <input type="text" placeholder='Search...' className='search-input' onChange={handleSearch} />
        </div>
        </div>

        <div  className=' grid gap-10 mt-5'>
          {filterOut.map((product, index) => (
            <div key={index} className='product-card flex gap-10'>
              <img src={product.img} alt={product.name} className='product-image' />
              <div>
                <h2 className='product-name'><span className='font-bold'>Name : </span>{product.name}</h2>
              <p className='product-category'><span className='font-bold'>Category : </span>{product.category}</p>
              <p className='product-price'><span className='font-bold'>Price : </span>${product.price}</p>
              <p className='product-description'><span className='font-bold'>Description : </span>{product.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </>
  )
}

export default App

import React from 'react'
import Banner from '../Banner/Banner';
import ProductList from '../ProductList/ProductList';
import Cards from '../Cards/Cards';

const CategoryPage = ({title,bgImage,categories=[]}) => {
    
    let fiterItems = categories.includes('All')
    ?ProductList
    :ProductList.filter(item=>categories.includes(item.category))

    const renderProduct = fiterItems.map(product=>{
        return (
            <Cards key={product.id} name={product.name} price={product.price} image={product.image}/>
        )
    })

  return (
    <div>
        <Banner title = {title} bgImage={bgImage}/>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-9 py-10 px-10 max-w-350 mx-auto'>
            {renderProduct}
        </div>
    </div>
  )
}

export default CategoryPage;
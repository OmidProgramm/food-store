import React from 'react';
import CategoryPage from '../CategoryPage/CategoryPage';
import BgAll from '../../assets/images/all_products.png';

const AllProducts = () => {
  return (
    <div>
        <CategoryPage title= "All Products" bgImage={BgAll} categories={['All']}/>
    </div>
  )
}

export default AllProducts;
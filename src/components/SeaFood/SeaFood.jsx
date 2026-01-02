import React from 'react';
import CategoryPage from '../CategoryPage/CategoryPage';
import BgSeaFood from '../../assets/images/banner_seafood.png';


const SeaFood = () => {
  return (
    <div>
        <CategoryPage title= "Meat & SeaFood" bgImage={BgSeaFood} categories={['Meat','SeaFood']}/>
    </div>
  )
}

export default SeaFood;
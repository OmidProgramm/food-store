import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage';
import BgSeaFood from '../../assets/images/banner_seafood.png';


const SeaFood = () => {
  return (
    <div>
        <CategoryPage title= "SeaFood" bgImage={BgSeaFood}/>
    </div>
  )
}

export default SeaFood;
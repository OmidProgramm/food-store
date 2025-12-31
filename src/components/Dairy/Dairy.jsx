import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage';
import BgDairy from '../../assets/images/banner_dairy.png';
const Dairy = () => {
  return (
    <div>
        <CategoryPage title = "Dairy" bgImage={BgDairy}/>
    </div>
  )
}

export default Dairy;
import React from 'react'
import Heading from '../Heading/Heading';
import FruitsCat from '../../assets/images/fruits_vegetables.png';
import eggMilk from '../../assets/images/egg_milk.png';
import meatSeafood from '../../assets/images/meat_seafood.png';
import Button from '../Button/Button';

const Category = () => {

    const renderCards = category.map(card=>{
        // Card
        return (
            <div className='md:flex-1 base-[300px]' key={card.id}>
                {/* Card Image */}
                <div className='h-3/5 md:h-1/3 w-full min-h-[30vh] relative -mb-10'>
                <img src={card.image} alt="card image" className='h-1/1 object-cover w-3/4 md:w-1/1 rounded-4xl absolute left-10 md:left-0 bottom-0'/>
                </div>
                {/* Card Content */}
                <div className='pt-17 pb-15 p-8 rounded-xl'>
                    <h3 className='text-pink-400 text-3xl font-bold'>{card.title}</h3>
                    <p className='text-blue-300 mt-3 mb-9 text-left'>{card.description}</p>
                    <Button content="See all"/>
                </div>
            </div>
        )
    })
  return (
    <section>
        <div className='max-w-350 mx-auto px-10 py-20'>
            <Heading highligt="Shop" heading="by Category"/>

            {/* Category Cards */}
            <div className='flex gap-10 md:mt-15 mt-10 flex-wrap'>
                {renderCards}
            </div>
        </div>
    </section>
  )
}

export default Category;

const category = [
    {
        id: 1,
        title: 'Fruits & Veggies',
        description : 'Fresh, organic produce sourced daily from local farms. Descover a wide selection of seasonal fruits and crisp vegetables.',
        image: FruitsCat
    },
    {
        id: 2,
        title: 'Meat & SeaFood',
        description : 'High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more',
        image: meatSeafood
    },
    {
        id: 3,
        title: 'Dairy and Eggs',
        description : 'Wholesome dairy products and free-range-eggs. From creamy milk and yogurt to artisanal cheeses.',
        image: eggMilk
    }
]
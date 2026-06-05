import Image from 'next/image';
import React from 'react';

const FoodFDetailsPage = async ({params}) => {
    const {foodId} =  await params;
    const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodId}`)
    const data = await res.json();
    const { dish_name, image_link, category, main_ingredients } = data.data;
    return (
        <div>
         <h2 >showing details of food: {foodId}</h2>
         <h3 className='text-3xl font-bold'>{dish_name}</h3>
         <Image
            src={image_link}
            alt={dish_name}
            width={300}
            height={300}
         />
         <p>Category: {category}</p>
         <p>Price: ${ Number(data.data.price).toFixed(2)}</p>
         <h2 className= 'text-2xl'> Main Ingredients:</h2>
         <ul className='list-disc list-inside'>
            {main_ingredients.map((ingredient, index) => <li key={index}>{ingredient}</li>)
            }
         </ul>

        </div>
    );
};

export default FoodFDetailsPage;
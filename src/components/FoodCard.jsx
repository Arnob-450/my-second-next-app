import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const FoodCard = ({ food }) => {
    const { dish_name, image_link, category, price, id } = food
    return (
        <div>
            <div className="card bg-base-100  shadow-sm">
                <figure>
                    <Image
                        src={image_link}
                        alt={dish_name}
                        width={400}
                        height={300}
                    ></Image>


                </figure>
                <div className="card-body">
                    <h2 className="card-title">
                        {dish_name}
                        <div className="badge badge-secondary">NEW</div>
                    </h2>
                    <p><small> category: {category}</small></p>
                    <p>${price.toFixed(2)}</p>
                    <div className="card-actions justify-end">
                        <button className="btn btn-primary">Add to Cart</button>
                        <Link href={`/foods/${id}`}>
                         
                         <button className="btn btn-ghost">View Details</button>
                         </Link>
                        
                    
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;
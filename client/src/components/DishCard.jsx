import React from 'react';
import { GiApothecary } from "react-icons/gi";

const DishCard = ({ dish, onToggleAdd, onViewDetails, onViewIngredients }) => {
  const buttonText = dish.isAdded ? 'Remove' : 'Add +';

  return (
    <div className='dish-card' onClick={() => onViewDetails(dish)}>
      <div className='dish-card-details'>
        <h4>{dish.name}</h4>
        <p>{dish.description}</p>
        {/* Stop event propagation when clicking on Ingredients */}
        <p className='ingredient' onClick={(e) => {
          e.stopPropagation(); 
          onViewIngredients(dish);
        }}>
          <GiApothecary /> Ingredients
        </p>
      </div>
      <div className='dish-card-image'>
        <img src={dish.image} alt={dish.name} />
        <button 
          type="button" 
          className="add-button"
          onClick={(e) => {
            e.stopPropagation(); // Prevent triggering onViewDetails
            onToggleAdd(dish.id);
          }}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default DishCard;

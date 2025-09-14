import React from 'react';
import DishCard from './DishCard';

const DishList = ({ dishes, onToggleAdd, onViewDetails, onViewIngredients }) => {
  if (!dishes || dishes.length === 0) {
    return (
      <div className="dish-list empty">
        <p>No dishes found. Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="dish-list">
      {dishes.map(dish => (
        <DishCard 
          key={dish.id} 
          dish={dish} 
          onToggleAdd={onToggleAdd} 
          onViewDetails={onViewDetails}
          onViewIngredients={onViewIngredients}
        />
      ))}
    </div>
  );
};

export default DishList;

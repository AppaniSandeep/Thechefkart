import React from 'react'

const Filter = () => {
  return (
    <div>
      <h3>Filter Dishes</h3>
      <input type="text" placeholder="Search by name..." />
      <select>
        <option value="">All Categories</option>
        <option value="vegan">Vegan</option>
        <option value="vegetarian">Vegetarian</option>
        <option value="non-vegetarian">Non-Vegetarian</option>
      </select>
    </div>
  )
}

export default Filter

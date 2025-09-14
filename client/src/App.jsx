import { use, useState, useEffect } from 'react'
import DishList from './components/DishList';
import { MdKeyboardArrowLeft } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { RiArrowDropUpLine } from "react-icons/ri";
import { IoIosArrowForward } from "react-icons/io";
import './App.css'


const menuItems = [
 {
    id: 1,
    name: "Caesar Salad",
    description: "Fresh romaine lettuce with parmesan cheese, croutons, and caesar dressing",
    category: "starter",
    isVeg: true,
    image: "/caesar-salad.png",
    ingredients: [
      { name: "Romaine Lettuce", quantity: "2 cups" },
      { name: "Parmesan Cheese", quantity: "1/4 cup" },
      { name: "Croutons", quantity: "1/2 cup" },
      { name: "Caesar Dressing", quantity: "3 tbsp" },
      { name: "Black Pepper", quantity: "to taste" },
    ],
  },
  {
    id: 2,
    name: "Buffalo Chicken Wings",
    description: "Spicy chicken wings served with blue cheese dip",
    category: "starter",
    isVeg: false,
    image: "/buffalo-chicken-wings.png",
    ingredients: [
      { name: "Chicken Wings", quantity: "1 lb" },
      { name: "Buffalo Sauce", quantity: "1/4 cup" },
      { name: "Blue Cheese Dressing", quantity: "2 tbsp" },
      { name: "Celery Sticks", quantity: "4 pieces" },
      { name: "Butter", quantity: "2 tbsp" },
    ],
  },
  {
    id: 3,
    name: "Bruschetta",
    description: "Toasted bread topped with fresh tomatoes, basil, and garlic",
    category: "starter",
    isVeg: true,
    image: "/bruschetta-appetizer.jpg",
    ingredients: [
      { name: "Baguette Slices", quantity: "6 pieces" },
      { name: "Fresh Tomatoes", quantity: "2 medium" },
      { name: "Fresh Basil", quantity: "1/4 cup" },
      { name: "Garlic", quantity: "2 cloves" },
      { name: "Olive Oil", quantity: "2 tbsp" },
      { name: "Balsamic Vinegar", quantity: "1 tbsp" },
    ],
  },

  // Main Course
  {
    id: 4,
    name: "Grilled Salmon",
    description: "Fresh Atlantic salmon grilled to perfection with herbs",
    category: "main",
    isVeg: false,
    image: "/grilled-salmon-fillet.jpg",
    ingredients: [
      { name: "Salmon Fillet", quantity: "6 oz" },
      { name: "Lemon", quantity: "1/2 piece" },
      { name: "Fresh Dill", quantity: "1 tbsp" },
      { name: "Olive Oil", quantity: "1 tbsp" },
      { name: "Salt", quantity: "to taste" },
      { name: "Black Pepper", quantity: "to taste" },
    ],
  },
  {
    id: 5,
    name: "Vegetable Pasta",
    description: "Penne pasta with seasonal vegetables in marinara sauce",
    category: "main",
    isVeg: true,
    image: "/vegetable-pasta-marinara.jpg",
    ingredients: [
      { name: "Penne Pasta", quantity: "1 cup" },
      { name: "Bell Peppers", quantity: "1/2 cup" },
      { name: "Zucchini", quantity: "1/2 cup" },
      { name: "Marinara Sauce", quantity: "1/2 cup" },
      { name: "Parmesan Cheese", quantity: "2 tbsp" },
      { name: "Fresh Basil", quantity: "1 tbsp" },
    ],
  },
  {
    id: 6,
    name: "BBQ Ribs",
    description: "Tender pork ribs with smoky BBQ sauce",
    category: "main",
    isVeg: false,
    image: "/bbq-pork-ribs.jpg",
    ingredients: [
      { name: "Pork Ribs", quantity: "1 lb" },
      { name: "BBQ Sauce", quantity: "1/4 cup" },
      { name: "Brown Sugar", quantity: "2 tbsp" },
      { name: "Paprika", quantity: "1 tsp" },
      { name: "Garlic Powder", quantity: "1 tsp" },
      { name: "Salt", quantity: "1 tsp" },
    ],
  },

  // Desserts
  {
    id: 7,
    name: "Chocolate Cake",
    description: "Rich chocolate cake with chocolate frosting",
    category: "dessert",
    isVeg: true,
    image: "/chocolate-cake-slice.jpg",
    ingredients: [
      { name: "Chocolate Cake", quantity: "1 slice" },
      { name: "Chocolate Frosting", quantity: "2 tbsp" },
      { name: "Cocoa Powder", quantity: "1 tsp" },
      { name: "Vanilla Extract", quantity: "1/2 tsp" },
      { name: "Powdered Sugar", quantity: "1 tbsp" },
    ],
  },
  {
    id: 8,
    name: "Tiramisu",
    description: "Classic Italian dessert with coffee and mascarpone",
    category: "dessert",
    isVeg: true,
    image: "/tiramisu-dessert.jpg",
    ingredients: [
      { name: "Ladyfinger Cookies", quantity: "6 pieces" },
      { name: "Mascarpone Cheese", quantity: "1/4 cup" },
      { name: "Strong Coffee", quantity: "1/4 cup" },
      { name: "Cocoa Powder", quantity: "1 tsp" },
      { name: "Sugar", quantity: "2 tbsp" },
      { name: "Egg Yolks", quantity: "2 pieces" },
    ],
  },
  {
    id: 9,
    name: "Ice Cream Sundae",
    description: "Vanilla ice cream with chocolate sauce and nuts",
    category: "dessert",
    isVeg: true,
    image: "/ice-cream-sundae.jpg",
    ingredients: [
      { name: "Vanilla Ice Cream", quantity: "2 scoops" },
      { name: "Chocolate Sauce", quantity: "2 tbsp" },
      { name: "Whipped Cream", quantity: "1 tbsp" },
      { name: "Chopped Nuts", quantity: "1 tbsp" },
      { name: "Cherry", quantity: "1 piece" },
    ],
  },

  // Sides
  {
    id: 10,
    name: "French Fries",
    description: "Crispy golden french fries with sea salt",
    category: "sides",
    isVeg: true,
    image: "/french-fries-golden.jpg",
    ingredients: [
      { name: "Potatoes", quantity: "2 medium" },
      { name: "Vegetable Oil", quantity: "for frying" },
      { name: "Sea Salt", quantity: "to taste" },
      { name: "Black Pepper", quantity: "pinch" },
    ],
  },
  {
    id: 11,
    name: "Garlic Bread",
    description: "Toasted bread with garlic butter and herbs",
    category: "sides",
    isVeg: true,
    image: "/garlic-bread-herbs.jpg",
    ingredients: [
      { name: "Bread Slices", quantity: "4 pieces" },
      { name: "Butter", quantity: "3 tbsp" },
      { name: "Garlic", quantity: "3 cloves" },
      { name: "Fresh Parsley", quantity: "1 tbsp" },
      { name: "Salt", quantity: "pinch" },
    ],
  },
  {
    id: 12,
    name: "Coleslaw",
    description: "Fresh cabbage salad with creamy dressing",
    category: "sides",
    isVeg: true,
    image: "/coleslaw-fresh.jpg",
    ingredients: [
      { name: "Cabbage", quantity: "2 cups" },
      { name: "Carrots", quantity: "1/2 cup" },
      { name: "Mayonnaise", quantity: "3 tbsp" },
      { name: "Vinegar", quantity: "1 tbsp" },
      { name: "Sugar", quantity: "1 tsp" },
      { name: "Salt", quantity: "to taste" },
    ],
  },
]


const tabItems = [
  { id: 1, labelName: "STARTER", value: "starter" },
  { id: 2, labelName: "MAIN COURSE", value: "main" },
  { id: 3, labelName: "DESSERT", value: "dessert" },
  { id: 4, labelName: "SIDES", value: "sides" },
];

function App() {
  const [searchItem, setSearchItem] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [vegOnly, setVegOnly] = useState(false);
  const [nonVegOnly, setNonVegOnly] = useState(false);
  const [filteredItems, setFilteredItems] = useState(menuItems);

  const [mainCourseCount, setMainCourseCount] = useState(0);
  const [starterCount, setStarterCount] = useState(0);
  const [desertCount, setDesertCount] = useState(0);
  const [sidesCount, setSidesCount] = useState(0);
  const [dishList, setDishList] = useState(menuItems.map(item => ({...item, isAdded: false})))

  const [selectedDish, setSelectedDish] = useState(null);
  const [showIngredientModal, setShowIngredientModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  

  const handleToggleAdd = (id) => {
  setDishList(prev =>
    prev.map(dish =>
      dish.id === id ? { ...dish, isAdded: !dish.isAdded } : dish
    )
  );
};

const handleViewDetails = (dish) => {
  setSelectedDish(dish);
  setShowDetailModal(true);
};

const handleViewIngredients = (dish) => {
  setSelectedDish(dish);
  setShowIngredientModal(true);
};

const closeModals = () => {
  setShowIngredientModal(false);
  setShowDetailModal(false);
  setSelectedDish(null);
};


  useEffect(() => {
  let updatedItems = dishList;

  if (selectedCategory) {
    updatedItems = updatedItems.filter(item => item.category === selectedCategory);
  }

  if (vegOnly) {
    updatedItems = updatedItems.filter(item => item.isVeg);
  } else if (nonVegOnly) {
    updatedItems = updatedItems.filter(item => !item.isVeg);
  }

  if (searchItem.trim() !== "") {
    updatedItems = updatedItems.filter(item =>
      item.name.toLowerCase().includes(searchItem.toLowerCase())
    );
  }

  setFilteredItems(updatedItems);
}, [selectedCategory, vegOnly, nonVegOnly, searchItem, dishList]);


useEffect(() => {
  const starters = menuItems.filter(item => item.category === "starter").length;
  const mains = menuItems.filter(item => item.category === "main").length;

  const desserts = menuItems.filter(item => item.category === "dessert").length;
  const sides = menuItems.filter(item => item.category === "sides").length;

  setStarterCount(starters);
  setMainCourseCount(mains);
  setDesertCount(desserts);
  setSidesCount(sides);
},[]);

  return (
    <div className="App">
      <div className='search-bar'>
        <MdKeyboardArrowLeft />
        <input type="text" placeholder='Search dish for your party....' onChange={(e) => {setSearchItem(e.target.value)}} value={searchItem} />
        <CiSearch />
      </div>
      <div className='tab-items'>
        {tabItems.map(item => (
          <button key={item.id} onClick={() => setSelectedCategory(item.value.toLowerCase())}>
            {item.labelName}{item.id === 1 && ` (${starterCount})`}{item.id === 2 && ` (${mainCourseCount})`}{item.id === 3 && ` (${desertCount})`}{item.id === 4 && ` (${sidesCount})`}
          </button>
        ))}
      </div>
      <div className='filter-section'>
        <h5>{selectedCategory ? selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1) : "All"} Selected ({filteredItems.length})</h5>
        <div className='filter-buttons'>
          <button onClick={() => {setVegOnly(!vegOnly); if (!vegOnly) setNonVegOnly(false);}} style={{backgroundColor: vegOnly ? 'green' : 'grey'}}>Veg</button>
          <button onClick={() => {setNonVegOnly(!nonVegOnly); if (nonVegOnly) setVegOnly(false);}} style={{backgroundColor: nonVegOnly ? 'green' : 'grey'}}>Non-Veg</button>
        </div>
      </div>
      <div className='category-header'>
        <h4>North Indian</h4>
        <button><RiArrowDropUpLine /></button>
      </div>
      <div className='dish-list'>
        <DishList 
          dishes={filteredItems} 
          onToggleAdd={handleToggleAdd}
          onViewDetails={handleViewDetails}
          onViewIngredients={handleViewIngredients}
        />
      </div>
      <div className='bottom-bar'>
        <div className='total-dish-selected'>
          <h5>Total Dish Selected {dishList.filter(item => item.isAdded).length}</h5>
          <button><IoIosArrowForward /></button>
        </div>
        <button className='continue-button'>Continue</button>
      </div>
      {showIngredientModal && selectedDish && (
        <div className="modal-overlay" onClick={closeModals}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Ingredients for {selectedDish.name}</h3>
            <ul>
              {selectedDish.ingredients.map((ing, idx) => (
                <li key={idx}>{ing.name} - {ing.quantity}</li>
              ))}
            </ul>
            <button onClick={closeModals}>Close</button>
          </div>
        </div>
      )}  

      {showDetailModal && selectedDish && (
  <div className="modal-overlay" onClick={closeModals}>
    <div className="modal" onClick={(e) => e.stopPropagation()}>
      <h2>{selectedDish.name}</h2>
      <img src={selectedDish.image} alt={selectedDish.name} style={{ width: '100%', borderRadius: '8px' }} />
      <p>{selectedDish.description}</p>
      <h4>Ingredients:</h4>
      <ul>
        {selectedDish.ingredients.map((ing, i) => (
          <li key={i}>{ing.name} - {ing.quantity}</li>
        ))}
      </ul>
      <button onClick={closeModals}>Close</button>
    </div>
  </div>
)}
    
    </div>
  )
}

export default App

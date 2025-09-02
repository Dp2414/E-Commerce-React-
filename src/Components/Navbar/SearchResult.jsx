import React from 'react'
import { useNavigate } from 'react-router-dom'
import "./SearchResults.css"

const SearchResult = ({results, input, setInput, selectedIndex}) => {
  const navigate = useNavigate();
  
  const handleClick = (product) => {
    const categoryRoutes = {
      'Mobiles': '/Mobiles',
      'Laptops': '/Laptops', 
      'TVs': '/TVs',
      'ACs': '/ACs',
      'Electronic Appliances': '/Electronics',
      'Clothing': '/Clothing'
    };
    
    const route = categoryRoutes[product.category];
    if (route) {
      navigate(`${route}/${product.id}`);
      setInput(''); // Clear input to close search results
    }
  };
  
  return (
    <div className="results-list" style={{display: input && input.length >= 1 ? 'block' : 'none'}}>
          {results.map((product, id) => {
              return <div key={id} className='searchresultsdisplay' onClick={() => handleClick(product)} style={{cursor: 'pointer', backgroundColor: id === selectedIndex ? '#e0e0e0' : 'transparent'}}> {product.title}
        </div>
     })}
    </div>
  );
}

export default SearchResult

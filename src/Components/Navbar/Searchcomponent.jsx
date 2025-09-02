
import React, { useState } from 'react'

const Searchcomponent = ({ input, setInput, setResults, selectedIndex, setSelectedIndex }) => {
  const fetchData = (value) => {
    const categories = [
      "Mobiles",
      "Laptops",
      "TVs",
      "ACs",
      "Electronics",
      "Clothing",
    ];

    Promise.all(
      categories.map((category) =>
        fetch(`http://localhost:8000/${category}`).then((res) => res.json())
      )
    ).then((results) => {
      const allProducts = results.flat();
      const filtered = allProducts.filter(
        (product) =>
          product.title.toLowerCase().includes(value.toLowerCase()) ||
          product.brand.toLowerCase().includes(value.toLowerCase())
      );
      console.log(filtered);
      setResults(filtered);
      // console.log(allProducts)
    });
  };

  const handleChange = (value) => {
    setInput(value);
    fetchData(value);
  };
  return (
    <div className="d-flex searchform">
      <input
        className=" search"
        type="search"
        placeholder="Search"
        aria-label="Search"
        id="search"
        value={input}
        onChange={(e) => handleChange(e.target.value)}
        onKeyDown={(e) => {
          const results = document.querySelectorAll('.searchresultsdisplay');
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev => prev < results.length - 1 ? prev + 1 : 0);
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => prev > 0 ? prev - 1 : results.length - 1);
          } else if (e.key === 'Enter' && input.trim()) {
            e.preventDefault();
            if (selectedIndex >= 0 && results[selectedIndex]) {
              results[selectedIndex].click();
            } else if (results[0]) {
              results[0].click();
            }
          }
        }}
      />
      <button className=" searchbtn  " type="submit">
        <i className="bi bi-search"></i>
      </button>
    </div>
  );
};

export default Searchcomponent

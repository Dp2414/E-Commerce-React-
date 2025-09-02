import React, { useContext, useState } from 'react'
import './Navbar.css'
import { useNavigate } from "react-router-dom";
import Dropdown from './Dropdown';
import { Link } from 'react-router-dom';
import { CartContext } from '../../Context/Context';
import SuggestionsList from './SuggestionsList';
import Searchcomponent from './Searchcomponent';
import SearchResult from './SearchResult';
const Navbar = () => {
  const { count, setCount } = useContext(CartContext);
    const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [selectedCity, setSelectedCity] = useState(localStorage.getItem('selectedCity') || 'Hyderabad');
  
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad'];
  
  const handleCityChange = (city) => {
    setSelectedCity(city);
    localStorage.setItem('selectedCity', city);
  };
  
  return (
    <>
      <nav className="navbar navone navbar-expand-lg sticky-top">
        <div className="container-fluid my-0">
          <Link className="navbar-brand" to="/E-Commerce-React-/">
            <img
              src="/logooo.png"
              alt="Logo"
              width="120"
              height="50"
              className="d-inline-block align-text-top logo"
            />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item ">
                <button
                  type="button"
                  className="btn btn-dark nav-link"
                  data-bs-toggle="modal"
                  data-bs-target="#cityModal"
                >
                  <div className="location my-3">
                    <i className="bi bi-geo-alt"></i>
                    <div className="delivery">
                      <p>Deliver to -</p>
                      <h4>{selectedCity} 500010</h4>
                    </div>
                  </div>
                </button>
              </li>
              <form id="searchform" role="search" className="searchdisplay">
                <Searchcomponent
                  setResults={setResults}
                  input={input}
                  setInput={setInput}
                  selectedIndex={selectedIndex}
                  setSelectedIndex={setSelectedIndex}
                />
                <SearchResult
                  results={results}
                  input={input}
                  setInput={setInput}
                  selectedIndex={selectedIndex}
                />
                {/* <div className="suggestions-list">
                <SuggestionsList />
              </div> */}
              </form>
              {/* <form
              className="d-flex searchform"
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                const searchValue = e.target.elements.search.value.trim();
                if (searchValue) {
                  navigate(`/search?q=${encodeURIComponent(searchValue)}`);
                }
              }}
            >
              <input
                className="search"
                type="search"
                name="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button className="searchbtn" type="submit">
                <i className="bi bi-search"></i>
              </button>
            </form> */}

              <li className="nav-item ok dropdown padding">
                <a
                  className="navlink dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <p className="p-0 m-0 userhello">
                    Hello,
                    {JSON.parse(localStorage.getItem("user"))?.email?.slice(
                      0,
                      4
                    ) || "User"}
                  </p>
                  <span className="userlists">Account & Lists</span>
                </a>
                <Dropdown count={count} setCount={setCount} />
              </li>
              <li className="nav-item returnorders ">
                <Link to="/orders" className="nav-link padding p-0 my-2">
                  Placed Orders
                </Link>
              </li>
              <li className="nav-item navcart ">
                <Link className="nav-link padding" to="/cart">
                  <span>
                    <i className="bi bi-cart3"></i>
                    <sup>{count}</sup>
                    <span className="cart">Cart</span>
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div
        className="modal fade"
        id="cityModal"
        tabIndex="-1"
        aria-labelledby="cityModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="cityModalLabel">
                Select Your City
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <h6>Choose your delivery location:</h6>
              {cities.map((city) => (
                <button
                  key={city}
                  type="button"
                  className={`btn ${
                    selectedCity === city
                      ? "btn-primary"
                      : "btn-outline-primary"
                  } m-1`}
                  onClick={() => handleCityChange(city)}
                  data-bs-dismiss="modal"
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar

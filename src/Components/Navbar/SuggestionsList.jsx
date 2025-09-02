import React, { useState } from 'react'

const SuggestionsList = ({ suggestions = [], onSelect }) => {
    const [searchInput, setInput] = useState('');
    
    function handleChange(e) {
        setInput(e.target.value);
        
    }
    
    const filteredSuggestions = suggestions.filter(item => 
        item.toLowerCase().includes(searchInput.toLowerCase())
    );

    return (
        <div>
            <input 
                type="text" 
                value={searchInput} 
                onChange={handleChange} 
                placeholder="Search..."
            />
            {searchInput && (
                <ul>
                    {filteredSuggestions.map((suggestion, index) => (
                        <li 
                            key={index} 
                            onClick={() => onSelect?.(suggestion)}
                        >
                            {suggestion}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default SuggestionsList

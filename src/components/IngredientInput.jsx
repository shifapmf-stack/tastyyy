import React from 'react';

const IngredientInput = ({ value, onChange, placeholder, autoFocus, disabled }) => {
    return (
        <div className="ingredient-input-container">
            <input
                type="text"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                autoFocus={autoFocus}
                disabled={disabled}
                className="ingredient-input"
            />
        </div>
    );
};

export default IngredientInput;

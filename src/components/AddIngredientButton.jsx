import React from 'react';

const AddIngredientButton = ({ onClick, disabled }) => {
    return (
        <button onClick={onClick} className="add-ingredient-btn" disabled={disabled}>
            <span className="plus-icon">+</span> Add ingredient
        </button>
    );
};

export default AddIngredientButton;

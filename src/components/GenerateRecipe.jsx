import React from 'react';

const GenerateRecipe = ({ onGenerate }) => {
    return (
        <div className="generate-container">
            <h2>Ready to Cook?</h2>
            <button className="generate-btn" onClick={onGenerate}>
                ✨ Generate Recipe
            </button>
        </div>
    );
};

export default GenerateRecipe;

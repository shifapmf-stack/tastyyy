import React from 'react';

const RecipeOutput = ({ recipe, onRestart }) => {
    if (!recipe) return null;

    return (
        <div className="recipe-output-container">
            <div className="recipe-header">
                <h2>{recipe.title}</h2>
                <p className="recipe-subtitle">{recipe.description}</p>
            </div>

            <div className="recipe-card">
                <div className="recipe-section">
                    <h3>🥬 Ingredients Needed</h3>
                    <ul className="recipe-list">
                        {recipe.ingredients.map((ing, index) => (
                            <li key={index}>{ing}</li>
                        ))}
                    </ul>
                </div>

                <div className="recipe-section">
                    <h3>👨‍🍳 Instructions</h3>
                    <ol className="recipe-steps">
                        {recipe.instructions.map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ol>
                </div>

                {recipe.tips && recipe.tips.length > 0 && (
                    <div className="recipe-section tips-section">
                        <h3>💡 Chef's Tips</h3>
                        <ul>
                            {recipe.tips.map((tip, index) => (
                                <li key={index}>{tip}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            <div className="action-btn-container">
                <button className="restart-btn" onClick={onRestart}>
                    Start Over ↺
                </button>
            </div>
        </div>
    );
};

export default RecipeOutput;

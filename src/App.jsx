import { useState } from 'react';
import IngredientInput from './components/IngredientInput';
import AddIngredientButton from './components/AddIngredientButton';
import LeafDecoration from './components/LeafDecoration';
import Logo from './components/Logo';
import ComplexitySelector from './components/ComplexitySelector';
import GenerateRecipe from './components/GenerateRecipe';
import RecipeOutput from './components/RecipeOutput';
import { generateRecipe } from './services/gemini';
import './index.css';

function App() {
  const [step, setStep] = useState(0); // 0: Ingredients, 1: Complexity, 2: Generate, 3: Output
  const [ingredients, setIngredients] = useState(['']);
  const [complexity, setComplexity] = useState(null);
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (index, value) => {
    const newIngredients = [...ingredients];
    newIngredients[index] = value;
    setIngredients(newIngredients);
  };

  const addIngredient = () => {
    setIngredients([...ingredients, '']);
  };

  const hasIngredients = ingredients.some(ing => ing.trim() !== '');

  const handleConfirmIngredients = () => {
    if (hasIngredients) {
      setStep(1);
    }
  };

  const handleSelectComplexity = (level) => {
    setComplexity(level);
    setStep(2);
  };

  const handleGenerate = async () => {
    setLoading(true);
    setStep(3); // Move to output view which will show loading state

    try {
      // Filter out empty ingredients
      const validIngredients = ingredients.filter(i => i.trim() !== '');
      const generatedRecipe = await generateRecipe(validIngredients, complexity);
      setRecipe(generatedRecipe);
    } catch (error) {
      alert("Something went wrong while cooking up your recipe. Please try again!");
      setStep(2); // Go back if error
    } finally {
      setLoading(false);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setIngredients(['']);
    setComplexity(null);
    setRecipe(null);
  };

  return (
    <>
      <LeafDecoration className="leaf-1" />
      <LeafDecoration className="leaf-2" />
      <LeafDecoration className="leaf-3" />

      <div className="app-container">
        <Logo />

        {step === 0 && (
          <>
            <div className="title-section">
              <h1>What's in your kitchen?</h1>
              <p className="subtitle">Enter the ingredients you have, and we'll cook up a storm!</p>
            </div>

            <div className="ingredients-list">
              {ingredients.map((ingredient, index) => (
                <IngredientInput
                  key={index}
                  value={ingredient}
                  onChange={(e) => handleInputChange(index, e.target.value)}
                  placeholder={`Ingredient ${index + 1}`}
                  autoFocus={index === ingredients.length - 1 && index > 0}
                  disabled={index > 0 && ingredients[index - 1].trim() === ''}
                />
              ))}
            </div>

            <AddIngredientButton
              onClick={addIngredient}
              disabled={ingredients[ingredients.length - 1].trim() === ''}
            />

            {hasIngredients && (
              <div className="action-btn-container">
                <button className="confirm-btn" onClick={handleConfirmIngredients}>
                  Confirm Ingredients ✓
                </button>
              </div>
            )}
          </>
        )}

        {step === 1 && (
          <ComplexitySelector onSelect={handleSelectComplexity} />
        )}

        {step === 2 && (
          <GenerateRecipe onGenerate={handleGenerate} />
        )}

        {step === 3 && (
          <>
            {loading ? (
              <div className="loading-container">
                <div className="spinner"></div>
                <p className="loading-text">Cooking up your recipe...</p>
              </div>
            ) : (
              <RecipeOutput
                recipe={recipe}
                onRestart={handleRestart}
              />
            )}
          </>
        )}

        {step > 0 && step < 3 && (
          <button
            style={{ marginTop: '20px', background: 'none', border: 'none', color: '#666', cursor: 'pointer', textDecoration: 'underline' }}
            onClick={() => setStep(step - 1)}
          >
            ← Back
          </button>
        )}
      </div>
    </>
  );
}

export default App;

import RecipeCard from './RecipeCard';
import { recipes } from '../data/recipes'; // Importing the named export
import './RecipeList.css';

function RecipeList() {
  return (
    <div className="recipe-list">
      {recipes.map((recipe) => (
        <RecipeCard 
          key={recipe.id} 
          title={recipe.title} 
          time={recipe.time} 
          difficulty={recipe.difficulty} 
        />
      ))}
    </div>
  );
}

export default RecipeList;
import './RecipeCard.css';

// 1. Destructure props and set default for difficulty
function RecipeCard({ title, time, difficulty = "Easy" }) {
  return (
    <div className="recipe-card">
      <h3>{title}</h3>
      
      {/* Show the base time and difficulty */}
      <p>Ready in {time} minutes</p>
      <p>Difficulty: {difficulty}</p>

      {/* Use arithmetic to double the time */}
      <p><strong>Double batch: {time * 2} minutes</strong></p>
    </div>
  );
}

export default RecipeCard;
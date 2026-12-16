export default function RecipeCard(props) {
  return (
    <section ref={props.ref} className="recipeCard">
      <h2>{props.recipe.name}</h2>
      <p>{props.recipe.description}</p>

      <div className="recipeMeta">
        <span>Prep: {props.recipe.prepTime} min</span>
        <span>Cook: {props.recipe.cookTime} min</span>
        <span>Difficulty: {props.recipe.difficulty}</span>
      </div>

      <h3>Ingredients</h3>
      <ul>
        {props.recipe.ingredients.map((item, index) => (
          <li key={index}>
            {item.name} — {item.quantity}
            {item.optional && " (Optional)"}
          </li>
        ))}
      </ul>

      <h3>Instructions</h3>
      <ol>
        {props.recipe.instructions.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>
    </section>
  );
}

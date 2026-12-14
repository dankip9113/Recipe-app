import React from "react";
import Recipe from "./Recipe";

import classes from "./RecipesList.module.css";

const RecipesList = (props) => {
  return (
    <div>
      <ul className={classes.list}>
        {props.recipes.map((recipe) => (
          <li key={recipe.id} className={classes.item}>
            <Recipe data={recipe.data} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecipesList;

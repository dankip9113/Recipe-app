import React from "react";
import Card from "../UI/Card";

import classes from "./Recipes.module.css";

const Recipe = (props) => {
  const Data = props.data;

  return (
    <Card className={classes.recipe}>
      <div>
        <h1>{Data.recipeName}</h1>
        <img alt="not found" src={URL.createObjectURL(Data.image)} />
        <h2>Ingredients</h2>
        {Data.ingredients.map((ingredient, index) => (
          <p key={`ing-${index}`}>
            {index + 1} {ingredient}
          </p>
        ))}
        <h2>Guides</h2>
        {Data.guides.map((guide, index) => (
          <p key={`guid-${index}`}>
            {index + 1} {guide}
          </p>
        ))}
      </div>
    </Card>
  );
};

export default Recipe;

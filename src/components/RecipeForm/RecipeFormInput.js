import React from "react";

import classes from "./RecipeFormInput.module.css";

const RecipeFormInput = (props) => {
  return (
    <input
      className={classes.input}
      name={props.name}
      type={props.type || "text"}
      value={props.value}
      onChange={props.onChange}
    />
  );
};

export default RecipeFormInput;

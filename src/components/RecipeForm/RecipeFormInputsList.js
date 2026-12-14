import React from "react";
import RecipeFormInput from "./RecipeFormInput";
import Card from "../UI/Card";

import classes from "./RecipeFormInputsList.module.css";

const RecipeFormInputsList = (props) => {
  return (
    <Card className={classes.inputs}>
      <ul>
        <RecipeFormInput
          name={props.name}
          value={props.value[props.name] || ""}
          onChange={props.onChange}
        />
        {props.inputs.map((input) => (
          <li key={input.name}>
            <RecipeFormInput
              name={input.name}
              value={props.value[input.name] || ""}
              onChange={props.onChange}
            />
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default RecipeFormInputsList;

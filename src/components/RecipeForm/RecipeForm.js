import React, { useState } from "react";
import RecipeFormInput from "./RecipeFormInput";
import RecipeFormInputsList from "./RecipeFormInputsList";
import Button from "../UI/Button";
import Card from "../UI/Card";

import classes from "./RecipeForm.module.css";
import ErrorModal from "../UI/ErrorModal";

const RecipeForm = (props) => {
  const [recipeNameInput, setRecipeNameInput] = useState();
  const [imageInput, setImageInput] = useState("");

  const [ingredientInputs, setIngredientInputs] = useState({});
  const [ingredientInputsList, setIngredientInputsList] = useState([]);
  const [guideInputs, setGuideInputs] = useState({});
  const [guideInputsList, setGuideInputsList] = useState([]);
  const [error, setError] = useState();

  const AddRecipeHandler = (event) => {
    event.preventDefault();
    if (!imageInput) {
      setError({
        title: "Invalid Input",
        message: "without image",
      });
      return;
    }
    if (recipeNameInput.trim().length === 0) {
      setError({
        title: "Unnamed Recipe",
        message: "Recipe must have name",
      });
      return;
    }
    if (
      Object.values(ingredientInputs).length === 0 ||
      Object.values(guideInputs).length === 0
    ) {
      setError({
        title: "Recipe without ingredient or guide",
        message: "Recipe must have at least one ingredient and guide ",
      });
      return;
    }

    props.onAddRecipe({
      recipeName: recipeNameInput,
      image: imageInput,
      ingredients: Object.values(ingredientInputs),
      guides: Object.values(guideInputs),
    });
    setRecipeNameInput("");
    setIngredientInputs({});
    setIngredientInputsList([]);
    setGuideInputs({});
    setGuideInputsList([]);
    setImageInput("");
  };

  const recipeChangeHandler = (event) => {
    setRecipeNameInput(event.target.value);
  };

  const imageChangeHandler = (event) => {
    const ALLOWED_TYPES = ["image/jpg", "image/jpeg", "image/png"];
    const image = event.target.files[0];
    if (!ALLOWED_TYPES.includes(image.type)) {
      setError({
        title: "invalid file",
        message: "file must be image",
      });
      return;
    }
    setImageInput(image);
  };

  const ingredientsChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setIngredientInputs((prevValues) => {
      if (value.trim().length === 0) {
        const { [name]: _, ...rest } = prevValues;
        return rest;
      }
      return { ...prevValues, [name]: value };
    });
  };

  const addIngredientInputsHandler = () => {
    const name = "ingredient" + Math.random().toString();
    setIngredientInputsList((prevList) => {
      return [...prevList, { name: name }];
    });
  };

  const guidesChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setGuideInputs((prevValues) => {
      if (value.trim().length === 0) {
        const { [name]: _, ...rest } = prevValues;
        return rest;
      }
      return { ...prevValues, [name]: value };
    });
  };

  const addGuideInputsHandler = () => {
    const name = "guide" + Math.random().toString();
    setGuideInputsList((prevList) => {
      return [...prevList, { name: name }];
    });
  };

  const errorHandler = () => {
    setError(null);
  };
  return (
    <div>
      {error && (
        <ErrorModal
          title={error.title}
          message={error.message}
          onConfirm={errorHandler}
        />
      )}
      <Card className={classes.form}>
        <form onSubmit={AddRecipeHandler}>
          <label>
            <h2>Recipe name</h2>
            <RecipeFormInput
              name="recipe"
              value={recipeNameInput || ""}
              onChange={recipeChangeHandler}
            />
          </label>
          <label>
            <h2>Image</h2>
            <div className={classes.uploadBox}>
              <input
                className={imageInput ? classes.hasImage : ""}
                style={
                  imageInput
                    ? {
                        backgroundImage: `url(${URL.createObjectURL(imageInput)})`,
                      }
                    : undefined
                }
                type="file"
                accept=".jpg,.jpeg,.png"
                onChange={imageChangeHandler}
              />
            </div>
          </label>
          <label>
            <h2>Ingredients</h2>
            <RecipeFormInputsList
              inputs={ingredientInputsList}
              name="ingredient"
              value={ingredientInputs}
              onChange={ingredientsChangeHandler}
            />
            <Button onClick={addIngredientInputsHandler}>
              Add new ingredient
            </Button>
          </label>

          <label>
            <h2>Guides</h2>
            <RecipeFormInputsList
              inputs={guideInputsList}
              name="guide"
              value={guideInputs}
              onChange={guidesChangeHandler}
            />
            <Button onClick={addGuideInputsHandler}>Add new guide</Button>
          </label>
          <Button type="submit">Add new Recipe</Button>
        </form>
      </Card>
    </div>
  );
};

export default RecipeForm;

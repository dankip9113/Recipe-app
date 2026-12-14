import React,{useState} from 'react';
import RecipeForm from './components/RecipeForm/RecipeForm';
import RecipesList from './components/Recipes/RecipesList';


function App() {

  const [recipesList,setRecipesList] = useState([])

  const addRecipeHandler =(data)=>{
    setRecipesList((prevRecipeList)=>{
      return [...prevRecipeList,{data:data,id:Math.random().toString()}]
    })
  }

  return (
    <div>
      <RecipeForm onAddRecipe={addRecipeHandler}/>
      <RecipesList recipes={recipesList}/>
    </div>
  );
}

export default App;

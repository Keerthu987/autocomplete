import React from 'react'
import "./App.css";

import Autocomplete from './Components/Autocomplete'

const App = () => {
  const fetchSuggestions=async(query)=>{
    const response=await fetch(
      `https://dummyjson.com/recipes/search?q=${query}`
    );
    if(!response.ok){
      throw new Error("Reponse not OK")
    }
    const result = await response.json();
    return result.recipes;
  }
  return (
    <div>
      <h1>Autocomplete</h1>
      <Autocomplete  placeholder={"Enter Recipe"}
        // staticData={staticData}
        fetchSuggestions={fetchSuggestions}
        dataKey={"name"}
        customLoading={<>Loading Recipes..</>}
        onSelect={(res) => console.log(res)}
        caching={true}
        onChange={(input) => {}}
        onBlur={(e) => {}}
        onFocus={(e) => {}}
        customStyles={{}}/>
    </div>
  )
}

export default App

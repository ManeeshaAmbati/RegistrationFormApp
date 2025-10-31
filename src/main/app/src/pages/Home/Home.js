import React,{useState} from 'react';

import Header from '../../CommonFiles/Header/Header';
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu';
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay';
function Home() {
	const [category,setCategory]=useState("All");
  return (
	<main className="container">
	  <Header/>
	  <ExploreMenu category={category} setCategory={setCategory}/>
	  <FoodDisplay category={category} searchText={""}/>
	</main>
  );
}

export default Home;



import React, { useEffect, useState } from "react";
import Card from "../UI/Card";
import './AvailableMeals.css'
import MealItem from "./MealItem";

function AvailableMeals()
{
   const[meallist,SetMealList] = useState([]);
   const[error,SetError] =useState(false);
   const[loading,SetLoading] =useState(false);
   useEffect(()=>{
      SetLoading(true);
      async function FetchMeals()
      {
        const response = await fetch('https://zwiggy-food-order-default-rtdb.firebaseio.com/meals.json');
        if(!response.ok)
        {
          SetError(true);
        }
        const meals = await response.json();
        console.log(meals);
        const loadedmeals=[];
        for(const key in meals)
        {
          loadedmeals.push(
            {
              id:key,
              name:meals[key].name,
              description:meals[key].description,
              price:meals[key].price
            }
          )
        }
        console.log(loadedmeals);
        SetMealList(loadedmeals);
        SetLoading(false);
      }
      FetchMeals();
   },[]);
   const list = meallist.map((meal)=>{
    return <MealItem 
            key={meal.id}
            name = {meal.name}
            description={meal.description}
            price={meal.price}
            id={meal.id}></MealItem>
   })
   return(
     <section className='meals'>
       <Card>
        <ul>{loading && !error && <h3 className='emptymeals'>Loading Meals...</h3>}</ul>
         <ul>{list.length === 0 && error && <h3 className='emptymeals'>Problem Occurred In Loading Meals!</h3>}</ul>
         <ul>{list.length === 0 && !error && !loading && <h3 className='emptymeals'>No Meals list found!</h3>}</ul>
         <ul>{list.length>0 && list}</ul>
        </Card>
     </section>
   );
}

export default AvailableMeals;
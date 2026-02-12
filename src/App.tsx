import React, { useEffect, useState } from "react";
import "./App.css";
import { Car } from "./data/model/car";
import DisplayCards from "./components/DisplayCards";
import CustomButton from "./components/Button";
import {deleteCar, extractPriceFromCarList, priceAverage, sortCar} from "./utils/helper";
import { DisplayPriceAverage } from "./components/DisplayPriceAverage";

function App() {
  const [cars, setCars] = useState([] as Car [] )
  const [sortDirection,setSortDirection] = useState(true);

  const [average, setAverage] = useState(0)


 useEffect(() => {
    const cars: Car[] = [
    { id: 1, brand: "Tesla", model: "Serie S", year: 2018, price: 20000 },
    { id: 2, brand: "BMW", model: "Serie X", year: 2018, price: 30000 },
    { id: 3, brand: "ODI", model: "Serie XS", year: 2018, price: 40000 },
    { id: 4, brand: "MERCEDES", model: "Serie XS", year: 2018, price: 80000 },
  ];
    setCars(cars )
  }, []);


  function handleSort() {
  setSortDirection(!sortDirection)
  sortCar(cars,sortDirection) ;
  }

  function handleDeletion(carId:number){
   setCars(deleteCar(cars,carId)) ;
  }

  function computeAverage() {
   const prices  : number [] = extractPriceFromCarList(cars)
   const average = priceAverage(prices);
   setAverage(average);
  }

  return (
    <div className="App flex items-center">
      <CustomButton onClick={handleSort} />
      <DisplayCards cars={cars} onDeletion={handleDeletion} />
        
      <DisplayPriceAverage average={average} computeAverage={computeAverage} />
        
     
    </div>
  );
}


export default App;

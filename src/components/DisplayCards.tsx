import React from "react";
import { Car } from "../data/model/car";
import CarCard from "./CarCard";

type DisplayCardsProps = { cars: Car[] , onDeletion : (id:number) => void };

export default function DisplayCards  ({ cars,onDeletion } : DisplayCardsProps) {
  const listItems = cars.map((car) => {
       return    (
    <CarCard key={car.id.toLocaleString()} car={car} onDeletion={handleOnDeletion} />
  );

  })

  function handleOnDeletion(id:number) {
    onDeletion(id)
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {listItems}
    </div>
  );
};


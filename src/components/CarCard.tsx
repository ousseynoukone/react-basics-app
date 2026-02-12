import { ReactNode } from "react";
import { Car } from "../data/model/car";
import CustoButton from "./Button";
import { deleteCar } from "../utils/helper";

type CardCarProps = {
  car: Car;
  onDeletion :(id : number)=>void;
};

export default function CarCard({ car , onDeletion}: CardCarProps) {
  const { brand, model, price, year,id } = car;

 


  return (
    <> 
<div className="flex items-center justify-between bg-white rounded-lg shadow-md border border-slate-200 px-4 py-3">
  
  <div className="flex items-center gap-8">
    <h3 className="font-semibold text-lg text-slate-800">
      {brand} · {model}
    </h3>

    <div className="flex gap-6">
      <div className="flex flex-col">
        <span className="text-slate-500 text-xs">Id</span>
        <span className="font-medium text-slate-900">
          {id.toLocaleString()}
        </span>
      </div>

      <div className="flex flex-col">
        <span className="text-slate-500 text-xs">Prix</span>
        <span className="font-medium text-slate-900">
          {price}
        </span>
      </div>

      <div className="flex flex-col">
        <span className="text-slate-500 text-xs">Année</span>
        <span className="font-medium text-slate-900">
          {year}
        </span>
      </div>
    </div>
  </div>

  <CustoButton label="Delete" onClick={() => onDeletion(id)} />

</div>

    </>
  );
}

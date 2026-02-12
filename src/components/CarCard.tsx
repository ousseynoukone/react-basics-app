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
    <article className="bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden">
      <header className="bg-slate-100 px-4 py-3 border-b border-slate-200">
        <h3 className="font-semibold text-lg text-slate-800">
          {brand} · {model}
        </h3>
      </header>
      <div className="p-4 space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-slate-500 text-sm">Id</span>
          <span className="font-medium text-slate-900">{id.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-500 text-sm">Prix</span>
          <span className="font-medium text-slate-900">{price}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-500 text-sm">Année</span>
          <span className="font-medium text-slate-900">{year}</span>
        </div>
      </div>
    </article>
     <CustoButton label="Delete " onClick={()=>onDeletion(id)}/> 
    </>
  );
}

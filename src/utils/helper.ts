import { Car } from "../data/model/car";

 function sortCar(cars:Car [],asc:boolean){
   cars.sort((a,b)=> { return asc ? a.price - b.price : b.price - a.price  ; });
}

 function deleteCar(cars:Car [],id:number){
    return cars.filter(car=>car.id != id)
}

function extractPriceFromCarList(cars:Car []) {
    const prices : number [] = cars.map(car => car.price)
    return prices;
}

function priceAverage(prices : number []) {
    return prices.reduce((a, b) => a + b) / prices.length;

}

export{ sortCar ,deleteCar,extractPriceFromCarList,priceAverage};
import CustoButton from "./Button";

type props = {
    average:number;
    computeAverage : VoidFunction
}
export function DisplayPriceAverage({average, computeAverage}:props) {
    return (
        <> 
        <div className="rounded p-2 bg-gray-300">
            <p className="text-xl ">
                {average}
            </p>
        </div>

        <CustoButton label="Compute Average" onClick={computeAverage}/>
        
        </>
    )
    
}
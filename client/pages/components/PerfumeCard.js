import Link from "next/link";

function PerfumeCard(porps ) {
 
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
      <img src={porps.image} alt={porps.name} className="h-48 w-96 object-contain" />
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold mb-1">{porps.name}</h3>
        <p className="text-gray-500 text-sm mb-3">{porps.brand}</p>
        <p className="text-gray-700 text-sm line-clamp-3 flex-grow">
          {porps.description || "No description available"}
        </p>
      </div>
     
      <button className="bg-pink-200 text-white px-4 py-2 rounded-b-lg hover:bg-pink-700" >
       <Link href={`/detail/${porps.id}`}> View Details</Link>
        </button>
      
    </div>
  );
}

export default PerfumeCard;
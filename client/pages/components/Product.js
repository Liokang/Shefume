function Product(props) {
    return(<>
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Left: Big Product Image */}
        <div className="flex justify-center items-center">
          <img
            src={props.image}
            alt={props.name}
            className="w-full max-w-md object-contain rounded-lg shadow-lg"
          />
        </div>

        {/* Right: Product Info */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{props.name}</h1>
          <p className="text-lg text-gray-600 mb-4">By {props.brand}</p>

          <p className="text-2xl text-green-600 font-semibold mb-4">
            ₹{props.price || "5,999"} {/* Default price if not from backend */}
          </p>

          <p className="mb-4 text-gray-700">{props.description}</p>

          <p className="mb-4">
            <strong>Notes:</strong> {props.notes}
          </p>
         
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold transition">
            Add to Cart
          </button>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold transition">
            Buy
          </button>
          
        </div>
      </div>
    </div>
    </>)
}

export default Product;
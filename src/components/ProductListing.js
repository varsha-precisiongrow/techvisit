import React from 'react'
import { Link } from 'react-router-dom'

const ProductListing = ({data,routePrefix}) => {
console.log("Received data in ProductListing:", data);


    return (
        
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {data.map((product) => (
                <div key={product.id} className="bg-gray-100 p-4 rounded shadow hover:bg-gray-200 transition duration-500">
                    <h2 className="text-xl font-bold my-2">{product.title}</h2>
                    <p className="text-gray-600">{product.subtitle}</p>
                    <img src={product.images[0]} alt={product.title} className="h-60 object-contain w-full rounded p-4" />
                    <Link
                        to={`/${routePrefix}/${product.id}`}
                       
                        className="bg-blue-400 hover:bg-[#2563eb] transition duration-500  py-2 px-4 text-white rounded  mt-2 inline-block"
                    >
                        View More
                    </Link>
                </div>
            ))}
        </div>
    )
}

export default ProductListing
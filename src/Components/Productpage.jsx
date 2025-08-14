import React from 'react'
import { usedata } from '../contexts/ShopContext';





function Productpage(){

    const { data, removedata,islogin } = usedata();
   console.log(data);

 
  if (data.length < 1) {
    // Early return if cart is empty
    return <div className="p-6 text-center text-gray-600">Nothing in the Cart</div>;
  }
  
   
  return (

    <div>
      <div className={`${islogin ?"bg-red-500":"bg-amber-500"}`}>helllo</div>
     
       <main className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">


        
        {data.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded shadow">
            <img src={product.images} alt={product.title} className="w-full h-40 object-cover rounded" />
            <h2 className="text-xl mt-2 font-semibold">{product.title}</h2>
            <p className="text-gray-600">${product.price}</p>
            <button onClick={() => removedata(product)} className="mt-3 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
             Remove from  Cart
            </button>
          </div>
        ))}
      </main>
 
    </div>
  )
}

export default Productpage

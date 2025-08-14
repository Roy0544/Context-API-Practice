import { Shopprovider, usedata } from "../contexts/ShopContext";
import useProducts from "../Hooks/useProducts";




function Home() {



   const { datas} = useProducts();
  //  console.log(data);  
   
  const { data, setdata,islogin,setislogin } = usedata();
     console.log(data);
  
     const addProduct=(product)=>{
      const exists = data.some((p) => p.id === product.id);
    if (!exists) {
      setdata((prev) => [...prev, product]);
    } else {
      console.log("Already in cart");
    }
     
  
  
  }
    


  const loginhandler=()=>{
    setislogin(!islogin)
  }
     
   
   return (
     <>


    <main className="p-6 max-w-7xl mx-auto">

<input onChange={loginhandler} type="checkbox"  />
<div>check for login</div>

      {/* Hero Section */}
      <section className="bg-blue-600 text-white rounded-lg p-8 mb-12 shadow-lg flex flex-col md:flex-row items-center">
        <div className="md:w-1/2">
          <h1 className="text-4xl font-bold mb-4">Welcome to My Shop</h1>
          <p className="mb-6 text-lg">
            Discover the best musical instruments and gear to fuel your creativity.
            Quality products at affordable prices.
          </p>
          <button className="bg-white text-blue-600 font-semibold px-6 py-3 rounded shadow hover:bg-gray-100 transition">
            Shop Now
          </button>
        </div>
        <div className="md:w-1/2 mt-8 md:mt-0">
          <img
            src="https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=800&q=80"
            alt="Musical instruments"
            className="rounded shadow-lg"
            />
        </div>
      </section>

      {/* Featured Products Intro */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Featured Products</h2>
        <p className="text-gray-700">
          Handpicked instruments and accessories to inspire your next masterpiece.
        </p>
         <div  className="grid grid-cols-3 gap-4 p-4">
      {datas.map((d) => (
        <div  key={d.id} className="p-4 border rounded">
          <img src={d.images[0]} alt={d.title} className="h-40 w-full object-cover" />
          <h2 className="font-semibold mt-2">{d.title}</h2>
          <p>${d.price}</p>
          <button  onClick={() => addProduct(d)} key={d.id} className="border cursor-pointer">Add Now</button>
        </div>
      ))}
    </div>
      </section>

      {/* The product list can be included here or in a separate component */}
    </main>
          
   
</>
  );
}

export default Home;

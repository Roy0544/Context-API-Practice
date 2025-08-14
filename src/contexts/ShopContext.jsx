// import { createContext ,useContext } from "react";

// export const ShopContext=createContext({
//     data:[
//         {
//             id:1,
//             title:"this is descripiton",
//             img:"",
//             price:5,
//         }
         
//     ]
// })  

// export const usedata=()=>{
//     return useContext(ShopContext)

// }

// export const Shopprovider = ShopContext.Provider



// ShopContext.jsx
import { createContext, useContext, useState } from "react";

// here is the intial state value 
export const ShopContext = createContext({
  data: [],
   removedata: () => {},
  
  

   
});

export const usedata = () => useContext(ShopContext);

export const Shopprovider = ({ children }) => {
   const [data, setdata] = useState([]);
    const removedata=(product)=>{
    const filter=data.filter((pro)=> pro.id!==product.
    id)
    setdata(filter)
}

  const [islogin, setislogin] = useState(false)

  return (
    <ShopContext.Provider value={{data,setdata,removedata,islogin,setislogin}}>
      {children}
    </ShopContext.Provider>
  );
};

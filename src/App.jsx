import React from "react";





import { Route, Routes,} from "react-router-dom";

import Layout from "./Layout";
import { Home, Productpage } from "./Components";
import { Shopprovider } from "./contexts/ShopContext";



export default function App() {
  return (


    

    
         <Shopprovider  >
      <Routes>
        <Route path="/" element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Productpage />} />

        
        </Route>
             
      </Routes>
         </Shopprovider>
    

    


  );
}

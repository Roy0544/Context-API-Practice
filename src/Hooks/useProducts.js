// useProducts.js
import { useEffect, useState } from "react";

export default function useProducts() {
  const [datas, setDatas] = useState([]);


  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((result) => {
        setDatas(result.products); // API returns { products: [...] }
       
      })
      
  }, []);

  return { datas};
}

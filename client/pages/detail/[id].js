import { useRouter } from "next/router";
import axios from "axios";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Product from "../components/Product";

function DetailPage() {
  const router = useRouter();
  const { id } = router.query;

  const [detail, setDetail] = useState({});
  const [loggedIn, setLoggedIn] = useState(false);

  const fetchPerfumeData = async () => {
    try {
     const response = await axios.get(`http://localhost:5000/perfumes/${id}`, {
      withCredentials: true,   // 🔑 include cookies
      });
      setDetail(response.data);
      console.log(response.data); // See the actual data
      setLoggedIn(true);   
    } catch (err) {
      console.error("Error fetching perfume details:", err);
      setLoggedIn(false);
    }
  };

  useEffect(() => {
    if (id) { // Wait until `id` is available from router
      fetchPerfumeData();
    }he
  }, [id]);

  return (
    <>
      <Navbar />
      <Product 
      name={detail.name} 
      brand={detail.brand} 
      image={detail.image_url} 
      description={detail.description} 
      notes={detail.notes} /> 
    </>
  );
}

export default DetailPage;

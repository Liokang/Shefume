import { useEffect,useState } from 'react';
import Navbar from './components/Navbar';
import axios from 'axios';
import PerfumeCard from './components/PerfumeCard';

function Home() {
  const [data,setData] = useState([]);
  const fetchPerfumeData = async () => {
    const response = await axios.get('http://localhost:5000/perfumes');
    setData(response.data.default);
  }
 useEffect(() => {
    fetchPerfumeData();
  }, []);

  return (
    <>
    <Navbar /> 
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 m-20">
  {data.map((p) => (
    <PerfumeCard 
    id={p._id} 
    name={p.name} 
    brand={p.brand} 
    description={p.description} 
    notes={p.notes} 
    image={p.image_url} />
  ))}
</div>
    </>
  );
}

export default Home;

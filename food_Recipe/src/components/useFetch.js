import React from 'react'
export const API_URL ="https://www.themealdb.com/api/json/v1/1/search.php?s=Arrabiata"
const useFetch = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    if(!API_URL) return;
    const fetchData = async () => {
      try { 
        const response = await fetch(API_URL);
        const result = await response.json();
        setData(result);
        setLoading(false);
      } catch (error) {
        setError(error);
        setLoading(false);
      }
    };
    fetchData();
  }, [API_URL]);
  return{data, loading, error};
}

export default useFetch

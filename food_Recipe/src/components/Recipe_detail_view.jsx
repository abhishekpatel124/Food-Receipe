import React from 'react'
import { useParams } from 'react-router-dom'
import useFetch, { API_URL } from './useFetch'


const Recipe_detail_view = () => {
  const {id} = useParams();

  const {data, loading, error} = useFetch(`${API_URL}lookup.php?i=${id}`);

  return (
    <>

      
    </>
  )
}

export default Recipe_detail_view


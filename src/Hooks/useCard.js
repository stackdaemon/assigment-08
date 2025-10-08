import axios from "axios"
import { useEffect, useState } from "react"

const useCard=()=>{

     const[card,setCard]=useState([])
     const[loading,setLoading]=useState(true)
     const [error,setError]=useState(null)

     useEffect(()=>{
          setLoading(true)
          axios("../Data.json")
          .then(data=>setCard(data.data))
          .catch(err=>setError(err))
          .finally(()=>setLoading(false))
     },[])
     return {card,loading,error}
}
export default useCard;
import Greetings from "../../components/greetings"
import Cards from "../../Components/Cards"
import { useState,useEffect } from "react"
import axios from "axios"



function Home(){
 const [data,setData] = useState ([])
   const baseURl = "https://dattebayo-api.onrender.com"
  
      const fetchingData = async () =>{
          try{
              const response = await axios.get(`${baseURl}/characters`)
              const characters = response.data.items || response.data.characters || response.data
              console.log("Fetched Data: ", response)
               setData(characters)
              
             
  
          }
          catch (error ){
              console.error("Error fetching data", error)
          }
  
      }
  
      useEffect(() => {
          fetchingData()
      },[])
    return (
      <>
      <h1>Naruto Characters</h1>

      <Cards  narutoData = {data}/>
      
      </>
     )


}

export default Home
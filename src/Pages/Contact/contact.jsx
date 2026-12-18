import Greetings from "../../components/greetings"
import Cards from "../../Components/Cards"
import { useState,useEffect } from "react"
import axios from "axios"

function Contact(){

   const [data,setData] = useState (null)
    const baseURl = "https://dragonball-api.com/api"

    const fetchData = async () =>{
        try{
            const apiResponse = await axios.get(`${baseURl}/characters`)
            console.log("Fetched Data: ", apiResponse)
            setData(apiResponse.data.items)
           

        }
        catch (error ){
            console.error("Error fetching data", error)
        }

    }

    useEffect(() => {
        fetchData()
    },[])

    return (
        <>
        <h1>Dragon Ball Characters</h1>
       

      <Cards dragonballData = {data}/>
        </>
      

     )
}

export default Contact
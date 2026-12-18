import Greetings from "../../components/greetings"
import Cards from "../../Components/Cards"
import { useState,useEffect } from "react"
import axios from "axios"


function About(){
   const [data, setData] = useState([]);
const baseURL = "https://hp-api.onrender.com/api";

const fetchCharacters = async () => {
  try {
    const response = await axios.get(`${baseURL}/characters`);
    console.log("Fetched Data: ", response.data);
    setData(response.data);
  } catch (error) {
    console.error("Error fetching data", error);
  }
};

useEffect(() => {
  fetchCharacters();
}, []);



    return (
      <>
      <h1>Harry Potter Characters</h1>

      <Cards getData = {data}/>
      
      </>
    
      
     )

}

export default About

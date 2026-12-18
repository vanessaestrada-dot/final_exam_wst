import React from "react";
import "./Cards.css"


const Card = ({dragonballData, narutoData, getData}) => {



    return(
        <div className="cards-container">
            {dragonballData?.map((character) =>(

                <div key={character.id} className="card">
                <img src={character.image} alt="character dragonball"  />
                <h2>{character.name}</h2>
                <p>{character.ki}</p>
            </div>

            ))}
            
            
             {narutoData?.map((character) =>(
                <div key={character.id} className="card">
                <img src={character.images?.[0]} alt="character naruto"  />
                <h2>{character.name}</h2>
            </div>

            ))}

             {getData?.map((character) => (
                <div key={character.id} className="card">
                    <img
                    src={character.image || "https://placehold.co"}
                    alt={character.name}
                    />
                    <h2>{character.name}</h2>
                </div>
                ))}


            
        </div>

    )


}

 export default Card

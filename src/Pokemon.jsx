import { useEffect, useState } from "react";
import "./index.css";
import { PokemonCards } from "./PokemonCards";

export const Pokemon = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loding, setLoding] = useState(true);
  const [error, setError] = useState(null);
  const [search , setSearch] = useState("");


  const API = "https://pokeapi.co/api/v2/pokemon?limit=24";

  const fetchpokemon = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      // console.log(data);
      const detailedPokemonData = data.results.map(async (curPokemon) => {
        // console.log(curPokemon.name);
        const res = await fetch(curPokemon.url);
        const data = await res.json();
        return data;
      });
      // console.log(detailedPokemonData);

      const detailResponses = await Promise.all(detailedPokemonData);
      console.log(detailResponses);
      setPokemon(detailResponses);
      setLoding(false);
    } catch (error) {
      //   console.log(error);
      setLoding(false);
      setError(error);
    }
  };

  useEffect(() => {
    fetchpokemon();
  }, []);

  // Search

  const searchContet = pokemon.filter((curPokemon) => 
    curPokemon.name.toLowerCase().includes(search.toLowerCase())
  )
  
  if (loding) {
    return (
      <div>
        <h1>Loding...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1>{error.message}</h1>
      </div>
    );
  }

  return (
    <section>
      <header>
        <h1>Lorem ipsum dolor sit amet.</h1>
      </header>
      <div className="pokemon-search">
        <input type="text" placeholder="Search Pokemon..." name="" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <div>
        <ul className="cards">
          {searchContet.map((curPokemon) => {
            // return <li className="card" key={curPokemon.id}>{curPokemon.name}</li>;
            return (
              <PokemonCards key={curPokemon.id} pokemonData={curPokemon} />
            );
          })}
        </ul>
      </div>
    </section>
  );
};

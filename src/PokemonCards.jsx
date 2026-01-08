export const PokemonCards = ({ pokemonData }) => {
  return (
    <>
      <li className="card">
        
        <figure>
          <img className="image"
            src={pokemonData.sprites.other.dream_world.front_default}
            alt={pokemonData.name}
          />
        </figure>
        <h2 className="pokemon-name">{pokemonData.name}</h2>
        <div className="pokemon-info">
          <p>
            {pokemonData.types.map((curType) => curType.type.name).join(", ")}
          </p>
        </div>
        <div className="pokemon-three-col">
          <p>
            <span>Height : </span> {pokemonData.height}
          </p>
          <p>
            <span>Weight : </span> {pokemonData.weight}
          </p>
          <p>
            <span>Speed : </span> {pokemonData.stats[5].base_stat}
          </p>
        </div>
        <div className="bottom-info">
         <div className="pokemon-three-col">
          <p>
            {pokemonData.base_experience}
            <span>Experience:</span> 
          </p>
        </div>
        <div className="pokemon-three-col">
          <p>
            {pokemonData.stats[1].base_stat}
            <span>Attack:</span> 
          </p>
        </div>
         <div className="pokemon-three-col">
          <p>
            {pokemonData.abilities.map((abilityInfo) => abilityInfo.ability.name)
            .slice(0,1)
            .join(", ")
            }
            <span>Abilities:</span> 
          </p>
        </div>
        </div>
      </li>
    </>
  );
};

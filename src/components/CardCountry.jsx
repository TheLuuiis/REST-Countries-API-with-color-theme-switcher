import '../style/components/CardCountry.css';

const CardCountry = ({ name, flag, population, region, capital }) => {
    return (  
        <div className="card__country">
            <img src={flag} alt={name} />
            <div className="card__description__country">
                <h2>{name}</h2>
                <p>Capital: {capital}</p>
                <p>Region: {region}</p>
                <p>Population: {population.toLocaleString()}</p>
            </div>
        </div>
    );
}
 
export default CardCountry;
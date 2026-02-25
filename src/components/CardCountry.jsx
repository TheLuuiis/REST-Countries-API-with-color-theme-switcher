import { Link } from 'react-router-dom';
import '../style/components/CardCountry.css';

const CardCountry = ({ code, name, flag, population, region, capital }) => {
    return (
        <Link to={`/country/${code}`} className="card__country">
            <img src={flag} alt={`Bandera de ${name}`} />
            <div className="card__description__country">
                <h2>{name}</h2>
                <p>Capital: {capital}</p>
                <p>Region: {region}</p>
                <p>Population: {population.toLocaleString()}</p>
            </div>
        </Link>
    );
}

export default CardCountry;
import '../style/components/CardCountry.css';

const CardCountry = () => {
    return (  
        <div className="card__country">
            <img src="/src/assets/image/ar.png" alt="argentina" />
            <div className="card__description__country">
                <h1>Argentina</h1>
                <p>Population: 303233</p>
                <p>Region: America</p>
                <p>Capital: Buenos aires</p>
            </div>
        </div>
        
    );
}
 
export default CardCountry;
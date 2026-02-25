import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import '../style/pages/CountryDetail.css';

const CountryDetail = () => {
    const { code } = useParams();
    const navigate = useNavigate();

    const [country, setCountry] = useState(null);
    const [borderCountries, setBorderCountries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCountry = async () => {
            try {
                setLoading(true);

                const response = await fetch(
                    `https://restcountries.com/v3.1/alpha/${code}?fields=cca3,name,flags,population,region,subregion,capital,tld,currencies,languages,borders`
                );
                const data = await response.json();
                const countryData = Array.isArray(data) ? data[0] : data;

                setCountry(countryData);

                if (countryData?.borders?.length) {
                    const bordersResponse = await fetch(
                        `https://restcountries.com/v3.1/alpha?codes=${countryData.borders.join(',')}&fields=cca3,name`
                    );
                    const bordersData = await bordersResponse.json();
                    setBorderCountries(bordersData);
                } else {
                    setBorderCountries([]);
                }
            } catch (error) {
                console.error('Error:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCountry();
    }, [code]);

    if (loading) return <p className="detail__status">Cargando país...</p>;
    if (!country) return <p className="detail__status">No se encontró el país.</p>;

    const currencies = country.currencies
        ? Object.values(country.currencies).map((c) => c.name).join(', ')
        : 'N/A';

    const languages = country.languages
        ? Object.values(country.languages).join(', ')
        : 'N/A';

    return (
        <section className="country__detail">
            <button className="detail__back" onClick={() => navigate(-1)}>
                ← Back
            </button>

            <div className="detail__content">
                <img
                    src={country.flags?.svg || country.flags?.png}
                    alt={`Bandera de ${country.name?.common}`}
                />

                <div className="detail__info">
                    <h1>{country.name?.common}</h1>

                    <div className="detail__columns">
                        <div>
                            <p><strong>Native Name:</strong> {country.name?.nativeName ? Object.values(country.name.nativeName)[0]?.common : 'N/A'}</p>
                            <p><strong>Population:</strong> {country.population?.toLocaleString() ?? 'N/A'}</p>
                            <p><strong>Region:</strong> {country.region ?? 'N/A'}</p>
                            <p><strong>Sub Region:</strong> {country.subregion ?? 'N/A'}</p>
                            <p><strong>Capital:</strong> {country.capital?.[0] ?? 'N/A'}</p>
                        </div>

                        <div>
                            <p><strong>Top Level Domain:</strong> {country.tld?.[0] ?? 'N/A'}</p>
                            <p><strong>Currencies:</strong> {currencies}</p>
                            <p><strong>Languages:</strong> {languages}</p>
                        </div>
                    </div>

                    <div className="detail__borders">
                        <strong>Border Countries:</strong>
                        <div className="detail__borders__list">
                            {borderCountries.length ? (
                                borderCountries.map((border) => (
                                    <Link key={border.cca3} to={`/country/${border.cca3}`}>
                                        {border.name?.common}
                                    </Link>
                                ))
                            ) : (
                                <span>No borders</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CountryDetail;
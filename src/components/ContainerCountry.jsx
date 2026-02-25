import { useState, useEffect } from 'react';
import '../style/components/ContainerCountry.css';
import CardCountry from './CardCountry';

const ContainerCountry = ({ searchTerm, selectedRegion }) => {
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() =>  {
        const fetchCountries = async () => {
            try {
                const response = await fetch(
                    'https://restcountries.com/v3.1/all?fields=cca3,name,capital,region,population,flags'
                );
                const data = await response.json();
                setCountries(data);
            } catch (error) {
                console.error("Error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCountries();
    }, []);

    const normalizedSearch = searchTerm.trim().toLowerCase();

    const filteredCountries = countries.filter((country) => {
        const countryName = country.name?.common?.toLowerCase() ?? '';
        const countryRegion = country.region ?? '';

        const matchesName =
            normalizedSearch === '' || countryName.startsWith(normalizedSearch);

        const matchesRegion =
            selectedRegion === 'All' || countryRegion === selectedRegion;

        return matchesName && matchesRegion;
    });

    if (loading) return <p>Cargando países...</p>;

    return (
        <div className="container__country">
            {filteredCountries.map((country) => (
                <CardCountry
                    key={country.cca3}
                    code={country.cca3}
                    name={country.name.common}
                    flag={country.flags.png}
                    population={country.population}
                    region={country.region}
                    capital={country.capital?.[0] ?? "N/A"}
                />
            ))}
        </div>
    );
}

export default ContainerCountry;
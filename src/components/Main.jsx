import { useState } from 'react';
import '../style/components/Main.css';
import ContainerCountry from './ContainerCountry';

const Main = () => {

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRegion, setSelectedRegion] = useState('All');
    return (  
        <div className="container__main">
            <div className="container__filter">
                <div className="input">
                    <input 
                        type="text" 
                        name='country' 
                        placeholder='Search for a country...'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18 10c0-4.41-3.59-8-8-8s-8 3.59-8 8 3.59 8 8 8c1.85 0 3.54-.63 4.9-1.69l5.1 5.1L21.41 20l-5.1-5.1A8 8 0 0 0 18 10M4 10c0-3.31 2.69-6 6-6s6 2.69 6 6-2.69 6-6 6-6-2.69-6-6"></path></svg>
                </div>
                <select 
                    className='filter__country' 
                    name="filter-country" 
                    value={selectedRegion} 
                    onChange={(e) => setSelectedRegion(e.target.value)}
                >
                    <option value="All">Select by Region...</option>
                    <option value="Africa">Africa</option>
                    <option value="Americas">America</option>
                    <option value="Asia">Asia</option>
                    <option value="Europe">Europe</option>
                    <option value="Oceania">Oceanía</option>
                </select>
            </div>
            <ContainerCountry
                searchTerm={searchTerm}
                selectedRegion={selectedRegion}
            />
        </div>
    );
}
 
export default Main;
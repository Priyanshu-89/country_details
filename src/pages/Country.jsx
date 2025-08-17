import React, { useEffect, useState, useTransition } from "react";
import { useParams } from "react-router-dom";
import { getCountryData, getCountryIndData } from "../api/postApi";
import Loader from "../components/ui/Loader";
import { CountryCard } from "../components/Layout/CountryCard";
import SearchFilter from "../components/ui/SearchFilter";


const Country = () => {
  const { name } = useParams();
  const [isPending, startTransition] = useTransition();
  const [countries, setCountries] = useState([]);
      const [search, setSearch] =useState();
      const [filter, setFilter] = useState("all")

  useEffect(() => {
    startTransition(async () => {
      try {
        if (name) {
          // Single country
          const res = await getCountryIndData(name);
          setCountries(res.data);
        } else {
          // All countries
          const res = await getCountryData();
          setCountries(res.data);
        }
      } catch (error) {
        console.error(error);
      }
    });
  }, [name]);

  if (isPending) return <Loader />;
// console.log(search, filter)

const searchCountry=(country)=>{
  if(search){
    return country?.name?.common.toLowerCase().includes(search.toLowerCase())
  }
  return country
}

const filterRegion=(country)=>{
  if(filter === "all") return country;
  return country.region === filter
}

const filterCountries=countries.filter((country)=>searchCountry(country) && filterRegion(country) )

  return (
    <section className="country-section">
      <SearchFilter search={search} setSearch={setSearch} filter={filter} setFilter={setFilter}/>
      <ul className="grid grid-four-cols">
        {filterCountries.map((country, index) => (
          <CountryCard key={index} country={country} />
        ))}
      </ul>
    </section>
  );
};

export default Country;

import React, { useEffect, useState, useTransition } from 'react'
import { getCountryData } from '../api/postApi'
import { CountryCard } from '../components/layout/CountryCard'
import { SeachFilter } from '../components/UI/SeachFilter'

const Country = () => {

    const [isPending, startTransition] = useTransition()
    const [countries, setCountries] = useState([])

    const [search, setSearch] = useState();
    const [filter, setFilter]= useState("all");

    useEffect(()=>{
        startTransition(async ()=>{
          const res = await  getCountryData()
          setCountries(res.data);
        })
    },[])

    if(isPending){
        return <h1>Loading...</h1>
    }
    const searchCountry = (country) =>{
        if(search){
            return country.name.common.toLowerCase().includes(search.toLowerCase());
        }
        return country;
    }

    const filterRegion = (country) =>{
        if(filter === "all") return country;
        return country.region === filter;
    }

   const filterCountries = countries.filter((country)=>searchCountry(country) && filterRegion(country) )

  return <section className='country-section'>
      <SeachFilter search={search} setSearch={setSearch}
       filter={filter} setFilter={setFilter}
       countries={countries} setCountries={setCountries}
      ></SeachFilter>
      <ul className='grid grid-four-cols'>
          {filterCountries.map((curCountry,index)=>{
              return <CountryCard country={curCountry} key={index}></CountryCard>
          })}
      </ul>
  </section>
}

export default Country

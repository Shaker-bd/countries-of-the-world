import React from "react";
import "./country.css";

const Country = ({ country }) => {
  console.log(country);
  const {
    population: { population },
    area: { area },
  } = country;
  const populationMessage =
    population / area > 500 ? "Populated" : "Not Populated";
  return (
    <div className="cardStyle">
      <img src={country.flags.flags.png} alt="" />
      <h3>Name: {country.name.common} </h3>
      <p>Population: {country.population.population} </p>
      <p>Area: {country.area.area}</p>
      <p>Density: {populationMessage}</p>
    </div>
  );
};

export default Country;

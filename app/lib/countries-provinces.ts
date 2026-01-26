import { Country, State, City } from "country-state-city";

// Get all countries
export const getAllCountries = () => {
  return Country.getAllCountries().map((country) => ({
    code: country.isoCode,
    name: country.name,
  }));
};

// Get states/provinces by country code
export const getStatesByCountry = (countryCode: string) => {
  if (!countryCode) return [];
  return State.getStatesOfCountry(countryCode).map((state) => ({
    code: state.isoCode,
    name: state.name,
  }));
};

// Get cities by country and state code
export const getCitiesByCountryAndState = (countryCode: string, stateCode: string) => {
  if (!countryCode || !stateCode) return [];
  return City.getCitiesOfState(countryCode, stateCode).map((city) => ({
    name: city.name,
  }));
};

// Get Vietnamese provinces/cities
export const getVietnameseProvinces = () => {
  return State.getStatesOfCountry("VN").map((state) => ({
    code: state.isoCode,
    name: state.name,
  }));
};

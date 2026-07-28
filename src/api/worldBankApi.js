import axios from 'axios';

// Environment variable configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.worldbank.org/v2';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000, // 15 seconds timeout
});

// Response interceptor for consistent error handling
api.interceptors.response.use(
  (response) => {
    // World Bank API sometimes returns 200 OK with an error message payload.
    // e.g. [{"message":[{"id":"120","key":"Invalid value","value":"The provided parameter value is not valid"}]}]
    if (Array.isArray(response.data) && response.data[0] && response.data[0].message) {
      const errorMsg = response.data[0].message[0]?.value || 'API returned an error in payload';
      return Promise.reject(new Error(errorMsg));
    }
    return response;
  },
  (error) => {
    let errorMessage = 'An unexpected error occurred.';
    
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      errorMessage = `Server Error: ${error.response.status}`;
    } else if (error.request) {
      // The request was made but no response was received
      errorMessage = 'Network Error: No response from server. Please check your connection.';
    } else {
      // Something happened in setting up the request that triggered an Error
      errorMessage = error.message;
    }
    
    // We could log to an external service here
    
    return Promise.reject(new Error(errorMessage));
  }
);

// Indicators
export const INDICATORS = {
  GDP: 'NY.GDP.MKTP.CD',
  POPULATION: 'SP.POP.TOTL',
  LIFE_EXPECTANCY: 'SP.DYN.LE00.IN',
};

// Top 10 countries for comparison
export const TOP_COUNTRIES = 'USA;CHN;JPN;DEU;IND;GBR;FRA;BRA;ITA;CAN';

// Fetch Global Trend Data (2000-2022)
export const fetchGlobalTrend = async (indicator) => {
  const response = await api.get(`/country/WLD/indicator/${indicator}?format=json&date=2000:2022&per_page=100`);
  if (!response.data || !response.data[1]) return [];
  
  // World Bank returns newest first, so we reverse for chronological order
  return response.data[1].filter(item => item.value !== null).reverse();
};

// Fetch Top Countries Data for a specific year (2022 is most complete recent year)
export const fetchTopCountries = async (indicator) => {
  const response = await api.get(`/country/${TOP_COUNTRIES}/indicator/${indicator}?format=json&date=2022`);
  if (!response.data || !response.data[1]) return [];
  
  return response.data[1].filter(item => item.value !== null);
};

// Fetch combined table data
export const fetchCountriesTableData = async () => {
  const [gdp, pop, life] = await Promise.all([
    fetchTopCountries(INDICATORS.GDP),
    fetchTopCountries(INDICATORS.POPULATION),
    fetchTopCountries(INDICATORS.LIFE_EXPECTANCY),
  ]);

  // Combine by country ID
  const combined = {};
  
  gdp.forEach(item => {
    combined[item.country.id] = { country: item.country.value, gdp: item.value };
  });
  
  pop.forEach(item => {
    if (combined[item.country.id]) combined[item.country.id].population = item.value;
  });
  
  life.forEach(item => {
    if (combined[item.country.id]) combined[item.country.id].lifeExpectancy = item.value;
  });

  return Object.values(combined);
};

// Fetch comprehensive data for Countries Analytics page
export const fetchAllCountriesAnalytics = async () => {
  const countriesRes = await api.get('/country/all?format=json&per_page=300');
  let countries = countriesRes.data[1] || [];
  
  // Filter out aggregates
  countries = countries.filter(c => c.region.value !== 'Aggregates');

  const [gdpRes, popRes, lifeRes] = await Promise.all([
    api.get(`/country/all/indicator/${INDICATORS.GDP}?format=json&date=2022&per_page=300`),
    api.get(`/country/all/indicator/${INDICATORS.POPULATION}?format=json&date=2022&per_page=300`),
    api.get(`/country/all/indicator/${INDICATORS.LIFE_EXPECTANCY}?format=json&date=2022&per_page=300`),
  ]);

  const gdp = gdpRes.data[1] || [];
  const pop = popRes.data[1] || [];
  const life = lifeRes.data[1] || [];

  const combined = countries.map(country => {
    const countryGdp = gdp.find(d => d.countryiso3code === country.id);
    const countryPop = pop.find(d => d.countryiso3code === country.id);
    const countryLife = life.find(d => d.countryiso3code === country.id);
    
    return {
      id: country.id,
      iso2Code: country.iso2Code,
      name: country.name,
      capital: country.capitalCity,
      region: country.region.value,
      incomeLevel: country.incomeLevel.value,
      gdp: countryGdp ? countryGdp.value : null,
      population: countryPop ? countryPop.value : null,
      lifeExpectancy: countryLife ? countryLife.value : null,
      lastUpdated: '2022'
    };
  });

  return combined;
};

// Fetch trend data for a single country
export const fetchCountryTrend = async (countryId, indicator) => {
  const response = await api.get(`/country/${countryId}/indicator/${indicator}?format=json&date=2010:2022`);
  if (!response.data || !response.data[1]) return [];
  return response.data[1].filter(item => item.value !== null).reverse();
};

export const fetchMultipleCountriesTrend = async (countryIds, indicator) => {
  if (!countryIds || countryIds.length === 0) return {};
  const idsString = countryIds.join(';');
  const response = await api.get(`/country/${idsString}/indicator/${indicator}?format=json&date=2010:2022&per_page=1000`);
  if (!response.data || !response.data[1]) return {};
  
  const grouped = {};
  response.data[1].forEach(item => {
    if (item.value !== null) {
      if (!grouped[item.country.value]) grouped[item.country.value] = [];
      grouped[item.country.value].push(item);
    }
  });
  
  for (const key in grouped) {
    grouped[key] = grouped[key].reverse();
  }
  
  return grouped;
};

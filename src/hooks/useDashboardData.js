import { useQuery } from '@tanstack/react-query';
import { 
  fetchGlobalTrend, 
  fetchTopCountries, 
  fetchCountriesTableData,
  fetchAllCountriesAnalytics,
  fetchCountryTrend,
  fetchMultipleCountriesTrend,
  INDICATORS 
} from '../api/worldBankApi';

export const useGlobalGDP = () => {
  return useQuery({
    queryKey: ['globalTrend', 'gdp'],
    queryFn: () => fetchGlobalTrend(INDICATORS.GDP),
    staleTime: 1000 * 60 * 60, // 1 hour
  });
};

export const useGlobalPopulation = () => {
  return useQuery({
    queryKey: ['globalTrend', 'population'],
    queryFn: () => fetchGlobalTrend(INDICATORS.POPULATION),
    staleTime: 1000 * 60 * 60,
  });
};

export const useGlobalLifeExpectancy = () => {
  return useQuery({
    queryKey: ['globalTrend', 'lifeExpectancy'],
    queryFn: () => fetchGlobalTrend(INDICATORS.LIFE_EXPECTANCY),
    staleTime: 1000 * 60 * 60,
  });
};

export const useTopCountriesPop = () => {
  return useQuery({
    queryKey: ['topCountries', 'population'],
    queryFn: () => fetchTopCountries(INDICATORS.POPULATION),
    staleTime: 1000 * 60 * 60,
  });
};

export const useCountriesTable = () => {
  return useQuery({
    queryKey: ['countriesTable'],
    queryFn: fetchCountriesTableData,
    staleTime: 1000 * 60 * 60,
  });
};

export const useCountriesAnalytics = () => {
  return useQuery({
    queryKey: ['countriesAnalytics'],
    queryFn: fetchAllCountriesAnalytics,
    staleTime: 1000 * 60 * 60,
  });
};

export const useCountryTrend = (countryId, indicator) => {
  return useQuery({
    queryKey: ['countryTrend', countryId, indicator],
    queryFn: () => fetchCountryTrend(countryId, indicator),
    staleTime: 1000 * 60 * 60,
    enabled: !!countryId && !!indicator,
  });
};

export const useMultipleCountriesTrend = (countryIds, indicator) => {
  return useQuery({
    queryKey: ['multipleCountriesTrend', countryIds, indicator],
    queryFn: () => fetchMultipleCountriesTrend(countryIds, indicator),
    staleTime: 1000 * 60 * 60,
    enabled: !!countryIds && countryIds.length > 0 && !!indicator,
  });
};


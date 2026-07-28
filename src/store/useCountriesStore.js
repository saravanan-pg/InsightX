import { create } from 'zustand';

const useCountriesStore = create((set) => ({
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  regionFilter: '',
  setRegionFilter: (region) => set({ regionFilter: region }),
  
  incomeFilter: '',
  setIncomeFilter: (income) => set({ incomeFilter: income }),
  
  sortBy: 'gdp',
  setSortBy: (sort) => set({ sortBy: sort }),
  
  sortOrder: 'desc',
  setSortOrder: (order) => set({ sortOrder: order }),
  
  selectedCountry: null,
  setSelectedCountry: (country) => set({ selectedCountry: country }),
  
  compareCountries: [],
  toggleCompareCountry: (country) => set((state) => {
    const exists = state.compareCountries.find(c => c.id === country.id);
    if (exists) {
      return { compareCountries: state.compareCountries.filter(c => c.id !== country.id) };
    }
    if (state.compareCountries.length >= 2) {
      // replace the second one
      return { compareCountries: [state.compareCountries[0], country] };
    }
    return { compareCountries: [...state.compareCountries, country] };
  }),
  clearCompare: () => set({ compareCountries: [] })
}));

export default useCountriesStore;

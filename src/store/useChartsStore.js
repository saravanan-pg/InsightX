import { create } from 'zustand';

const useChartsStore = create((set) => ({
  selectedCountries: [],
  setSelectedCountries: (countries) => set({ selectedCountries: countries }),
  
  selectedRegion: '',
  setSelectedRegion: (region) => set({ selectedRegion: region }),
  
  selectedIncome: '',
  setSelectedIncome: (income) => set({ selectedIncome: income }),
  
  selectedIndicator: 'GDP',
  setSelectedIndicator: (indicator) => set({ selectedIndicator: indicator }),
  
  selectedYear: '2022',
  setSelectedYear: (year) => set({ selectedYear: year }),
  
  chartType: 'all',
  setChartType: (type) => set({ chartType: type }),
  
  isFullScreen: false,
  toggleFullScreen: () => set((state) => ({ isFullScreen: !state.isFullScreen })),
  
  resetFilters: () => set({
    selectedCountries: [],
    selectedRegion: '',
    selectedIncome: '',
    selectedIndicator: 'GDP',
    selectedYear: '2022',
    chartType: 'all',
  })
}));

export default useChartsStore;

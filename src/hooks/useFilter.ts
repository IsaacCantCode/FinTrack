import { useState, useEffect, useMemo, useCallback } from 'react';
import { Transaction, Category } from '../types';

export type FilterType = 'all' | 'income' | 'expense';

export interface FilterState {
  search: string;
  type: FilterType;
  category: Category | 'all';
  dateFrom: Date | null;
  dateTo: Date | null;
}

export const useFilter = (transactions: Transaction[]) => {
  const [filter, setFilter] = useState<FilterState>({
    search: '',
    type: 'all',
    category: 'all',
    dateFrom: null,
    dateTo: null,
  });

  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filter.search);
    }, 300);
    return () => clearTimeout(timer);
  }, [filter.search]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      if (debouncedSearch) {
        const searchLower = debouncedSearch.toLowerCase();
        const nameMatch = t.name.toLowerCase().includes(searchLower);
        const categoryMatch = t.category.toLowerCase().includes(searchLower);
        if (!nameMatch && !categoryMatch) return false;
      }

      if (filter.type !== 'all' && t.type !== filter.type) return false;

      if (filter.category !== 'all' && t.category !== filter.category) return false;

      if (filter.dateFrom) {
        const tDate = new Date(t.date);
        if (tDate < filter.dateFrom) return false;
      }

      if (filter.dateTo) {
        const tDate = new Date(t.date);
        if (tDate > filter.dateTo) return false;
      }

      return true;
    });
  }, [transactions, debouncedSearch, filter.type, filter.category, filter.dateFrom, filter.dateTo]);

  const updateFilter = useCallback(<K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilter(prev => ({ ...prev, [key]: value }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilter({
      search: '',
      type: 'all',
      category: 'all',
      dateFrom: null,
      dateTo: null,
    });
  }, []);

  const hasActiveFilters = filter.search !== '' || filter.type !== 'all' || filter.category !== 'all' || filter.dateFrom || filter.dateTo;

  return {
    filter,
    filteredTransactions,
    updateFilter,
    clearFilters,
    hasActiveFilters,
    setSearch: (search: string) => updateFilter('search', search),
    setType: (type: FilterType) => updateFilter('type', type),
    setCategory: (category: Category | 'all') => updateFilter('category', category),
  };
};
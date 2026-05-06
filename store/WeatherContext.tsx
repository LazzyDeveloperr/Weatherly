import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppSettings } from '../types/weather';
import { DEFAULT_SETTINGS, DEFAULT_MY_CITIES, DEFAULT_FAVORITES } from '../data/mockData';

interface WeatherState {
  myCities: string[];
  favorites: string[];
  settings: AppSettings;
  recentSearches: string[];
  hasOnboarded: boolean;
}

type WeatherAction =
  | { type: 'ADD_CITY'; cityId: string }
  | { type: 'REMOVE_CITY'; cityId: string }
  | { type: 'ADD_FAVORITE'; cityId: string }
  | { type: 'REMOVE_FAVORITE'; cityId: string }
  | { type: 'UPDATE_SETTINGS'; settings: Partial<AppSettings> }
  | { type: 'ADD_RECENT_SEARCH'; query: string }
  | { type: 'CLEAR_RECENT_SEARCHES' }
  | { type: 'SET_ONBOARDED' }
  | { type: 'HYDRATE'; state: Partial<WeatherState> };

const initialState: WeatherState = {
  myCities: DEFAULT_MY_CITIES,
  favorites: DEFAULT_FAVORITES,
  settings: DEFAULT_SETTINGS,
  recentSearches: ['New York', 'London', 'Paris', 'Tokyo'],
  hasOnboarded: false,
};

function reducer(state: WeatherState, action: WeatherAction): WeatherState {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.state };
    case 'ADD_CITY':
      if (state.myCities.includes(action.cityId)) return state;
      return { ...state, myCities: [...state.myCities, action.cityId] };
    case 'REMOVE_CITY':
      return { ...state, myCities: state.myCities.filter(id => id !== action.cityId) };
    case 'ADD_FAVORITE':
      if (state.favorites.includes(action.cityId)) return state;
      return { ...state, favorites: [...state.favorites, action.cityId] };
    case 'REMOVE_FAVORITE':
      return { ...state, favorites: state.favorites.filter(id => id !== action.cityId) };
    case 'UPDATE_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.settings } };
    case 'ADD_RECENT_SEARCH': {
      const filtered = state.recentSearches.filter(s => s !== action.query);
      return { ...state, recentSearches: [action.query, ...filtered].slice(0, 6) };
    }
    case 'CLEAR_RECENT_SEARCHES':
      return { ...state, recentSearches: [] };
    case 'SET_ONBOARDED':
      return { ...state, hasOnboarded: true };
    default:
      return state;
  }
}

interface WeatherContextValue {
  state: WeatherState;
  dispatch: React.Dispatch<WeatherAction>;
}

const WeatherContext = createContext<WeatherContextValue | null>(null);

const STORAGE_KEY = '@weatherly_state';

export function WeatherProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then(raw => {
      if (raw) {
        try {
          const saved = JSON.parse(raw);
          dispatch({ type: 'HYDRATE', state: saved });
        } catch {}
      }
    });
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  return (
    <WeatherContext.Provider value={{ state, dispatch }}>
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather() {
  const ctx = useContext(WeatherContext);
  if (!ctx) throw new Error('useWeather must be used within WeatherProvider');
  return ctx;
}

import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';

export function useCurrency() {
  return useSelector((state: RootState) => state.currency.symbol);
}

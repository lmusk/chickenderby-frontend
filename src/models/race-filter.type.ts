import { SelectOption } from './select.type';

export interface RaceFilter {
  po?: SelectOption[];
  distance?: SelectOption[];
  terrain?: SelectOption[];
  'fee_min'?: string;
  'fee_max'?: string;
  'prize_min'?: string;
  'prize_max'?: string;
  onlyMyChickens?: boolean
}

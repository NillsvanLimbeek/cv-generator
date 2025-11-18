import type { Methodology } from '~/models/methodolody';
import type { Technology } from '~/models/technology';

export interface ApiDeleteResponse {
  '/technologies': Technology;
  '/methodologies': Methodology;
}

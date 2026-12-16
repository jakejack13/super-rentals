import { useRecommendedStore } from '@warp-drive/core';
import { JSONAPICache } from '@warp-drive/json-api';
import { JsonSuffixHandler } from 'super-rentals/utils/handlers';
import { RentalSchema, rentalType } from 'super-rentals/schemas/rental';

export default useRecommendedStore({
  cache: JSONAPICache,
  handlers: [JsonSuffixHandler],
  schemas: [RentalSchema],
  derivations: [rentalType],
});

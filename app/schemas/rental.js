import { withDefaults } from '@warp-drive/core/reactive';
import { Type } from '@warp-drive/core/types/symbols';

const COMMUNITY_CATEGORIES = ['Condo', 'Townhouse', 'Apartment'];

export function rentalType(record) {
  return COMMUNITY_CATEGORIES.includes(record.category)
    ? 'Community'
    : 'Standalone';
}
rentalType[Type] = 'rental-type';

export const RentalSchema = withDefaults({
  type: 'rental',
  fields: [
    { name: 'title', kind: 'attribute' },
    { name: 'owner', kind: 'attribute' },
    { name: 'city', kind: 'attribute' },
    { name: 'location', kind: 'attribute' },
    { name: 'category', kind: 'attribute' },
    { name: 'image', kind: 'attribute' },
    { name: 'bedrooms', kind: 'attribute' },
    { name: 'description', kind: 'attribute' },
    {
      name: 'type',
      kind: 'derived',
      type: 'rental-type',
      options: { key: 'type' },
    },
  ],
});

import { StoryObj } from '@storybook/angular';
import { ratingRender, ratingSource } from './rating-default.component';
import { RatingArgs } from './rating-source';

export const ShowLabels: StoryObj<RatingArgs> = {
  args: { showLabels: true },
  render: (args) => ratingRender(args),
  parameters: {
    docs: {
      source: ratingSource('app-rating-show-labels', 'RatingShowLabelsComponent')
    }
  }
};

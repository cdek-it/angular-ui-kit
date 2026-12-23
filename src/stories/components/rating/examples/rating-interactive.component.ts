import { StoryObj } from '@storybook/angular';
import { ratingRender, ratingSource } from './rating-default.component';
import { RatingArgs } from './rating-source';

export const Interactive: StoryObj<RatingArgs> = {
  args: { variant: 'interactive' },
  render: (args) => ratingRender(args),
  parameters: {
    docs: {
      source: ratingSource('app-rating-interactive', 'RatingInteractiveComponent')
    }
  }
};

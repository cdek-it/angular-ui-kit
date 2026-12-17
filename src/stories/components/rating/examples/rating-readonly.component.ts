import { StoryObj } from '@storybook/angular';
import { ratingRender, ratingSource } from './rating-default.component';
import { RatingArgs } from './rating-source';

export const Readonly: StoryObj<RatingArgs> = {
  args: { readonly: true },
  render: (args) => ratingRender(args),
  parameters: {
    docs: {
      description: {
        story: 'Режим только для чтения — значение отображается, но не может быть изменено.'
      },
      source: ratingSource('app-rating-readonly', 'RatingReadonlyComponent')
    }
  }
};

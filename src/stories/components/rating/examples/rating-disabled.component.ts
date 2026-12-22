import { StoryObj } from '@storybook/angular';
import { ratingRender, ratingSource } from './rating-default.component';
import { RatingArgs } from './rating-source';

export const Disabled: StoryObj<RatingArgs> = {
  args: { disabled: true },
  render: (args) => ratingRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Заблокированное состояние — компонент недоступен для взаимодействия. `disabled` не публичный `@Input()`, отключается через форму (`disabled: true` в `FormControl`), см. `ControlValueAccessor.setDisabledState`.'
      },
      source: ratingSource('app-rating-disabled', 'RatingDisabledComponent')
    }
  }
};

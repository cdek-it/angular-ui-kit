import { Meta, moduleMetadata } from '@storybook/angular';
import { fn } from 'storybook/test';
import { ExtraRatingComponent } from '../../../lib/components/rating/rating.component';
import { RatingArgs } from './examples/rating-source';
import * as RatingDefaultStories from './examples/rating-default.component';
import * as RatingDisabledStories from './examples/rating-disabled.component';
import * as RatingReadonlyStories from './examples/rating-readonly.component';
import * as RatingInteractiveStories from './examples/rating-interactive.component';
import * as RatingShowLabelsStories from './examples/rating-show-labels.component';

const meta: Meta<RatingArgs> = {
  title: 'Components/Form/Rating',
  component: ExtraRatingComponent,
  tags: ['autodocs', 'rating'],
  decorators: [moduleMetadata({ imports: [RatingDefaultStories.RatingDefaultComponent] })],
  parameters: {
    designTokens: { prefix: '--p-rating' },
    docs: {
      description: {
        component: `Компонент для отображения и выбора оценки в виде звёзд.

\`\`\`typescript
import { ExtraRatingComponent } from '@cdek-it/angular-ui-kit/components/rating';
\`\`\``
      }
    }
  },
  argTypes: {
    stars: { control: 'number', description: 'Количество отображаемых звёзд' },
    readonly: {
      control: false,
      description: 'Режим только для чтения — значение нельзя изменить',
      table: { disable: true }
    },
    variant: { control: false, description: 'Вариант отображения рейтинга', table: { disable: true } },
    autofocus: { control: 'boolean', description: 'Ставит фокус на рейтинг после первого рендера' },
    size: { control: 'select', options: ['small', 'base', 'large'], description: 'Размер звёзд: small, base, large' },
    area: { control: 'select', options: ['compact', 'extended'], description: 'Область клика по звёздам' },
    showLabels: { control: 'boolean', description: 'Показывать текстовые подписи под звёздами' },
    labelMin: { control: 'text', description: 'Подпись минимальной оценки. По умолчанию из локализации.' },
    labelMax: { control: 'text', description: 'Подпись максимальной оценки. По умолчанию из локализации.' },
    ariaLabel: { control: 'text', description: 'Доступное имя рейтинга. По умолчанию из локализации.' },
    ariaLabelledBy: { control: 'text', description: 'id элемента, текст которого подписывает рейтинг' },
    disabled: { control: 'boolean', description: 'Отключённое состояние' },
    value: { control: 'number', description: 'Текущая оценка' },
    onRate: { control: false, description: 'Событие изменения оценки' },
    onClear: { control: false, description: 'Событие сброса оценки' },
    onFocus: { control: false, description: 'Событие фокуса' },
    onBlur: { control: false, description: 'Событие потери фокуса' }
  } as Meta<RatingArgs>['argTypes'],
  args: {
    stars: 5,
    autofocus: false,
    size: 'small',
    area: 'compact',
    showLabels: false,
    labelMin: undefined,
    labelMax: undefined,
    ariaLabel: undefined,
    ariaLabelledBy: undefined,
    disabled: false,
    value: 3,
    onRate: fn(),
    onClear: fn(),
    onFocus: fn(),
    onBlur: fn()
  }
};
export default meta;

export { Default } from './examples/rating-default.component';
export { Disabled } from './examples/rating-disabled.component';
export { Readonly } from './examples/rating-readonly.component';
export { Interactive } from './examples/rating-interactive.component';
export { ShowLabels } from './examples/rating-show-labels.component';

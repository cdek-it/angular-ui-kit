import { Meta, moduleMetadata } from '@storybook/angular';
import { fn } from 'storybook/test';
import { ExtraRatingComponent } from '../../../lib/components/rating/rating.component';
import { RatingArgs } from './examples/rating-source';
import { Default, RatingDefaultComponent } from './examples/rating-default.component';
import { Disabled } from './examples/rating-disabled.component';
import { Readonly } from './examples/rating-readonly.component';
import { Interactive } from './examples/rating-interactive.component';
import { ShowLabels } from './examples/rating-show-labels.component';

const meta: Meta<RatingArgs> = {
  title: 'Components/Form/Rating',
  component: ExtraRatingComponent,
  tags: ['autodocs', 'rating'],
  decorators: [moduleMetadata({ imports: [RatingDefaultComponent] })],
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
    readonly: { control: 'boolean', description: 'Режим только для чтения — значение нельзя изменить' },
    autofocus: { control: 'boolean', description: 'Ставит фокус на рейтинг после первого рендера' },
    size: { control: 'select', options: ['small', 'base', 'large'], description: 'Размер звёзд: small, base, large' },
    variant: { control: 'select', options: ['display', 'interactive'], description: 'Вариант отображения рейтинга' },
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
  },
  args: {
    stars: 5,
    readonly: false,
    autofocus: false,
    size: 'small',
    variant: 'display',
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

export { Default, Disabled, Readonly, Interactive, ShowLabels };

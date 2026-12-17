import { Meta, moduleMetadata } from '@storybook/angular';
import { ReactiveFormsModule } from '@angular/forms';
import { fn } from 'storybook/test';
import {
  ExtraPasswordComponent,
  ExtraPasswordHeaderDirective,
  ExtraPasswordFooterDirective
} from '../../../lib/components/password/password.component';
import { PasswordArgs } from './examples/password-source';
import { Default, PasswordDefaultComponent } from './examples/password-default.component';
import { Error } from './examples/password-invalid.component';
import { Disabled } from './examples/password-disabled.component';
import { Readonly } from './examples/password-readonly.component';
import { FloatLabel } from './examples/password-float-label.component';
import { Clearable } from './examples/password-clearable.component';
import { Fluid } from './examples/password-fluid.component';
import { ToggleMask } from './examples/password-toggle.component';
import { Feedback } from './examples/password-feedback.component';
import { Template } from './examples/password-template.component';
import { Header } from './examples/password-header.component';
import { LabelLeft } from './examples/password-label-left.component';

const meta: Meta<PasswordArgs> = {
  title: 'Components/Form/Password',
  component: ExtraPasswordComponent,
  tags: ['autodocs', 'password'],
  decorators: [
    moduleMetadata({
      imports: [
        ExtraPasswordComponent,
        ExtraPasswordHeaderDirective,
        ExtraPasswordFooterDirective,
        ReactiveFormsModule,
        PasswordDefaultComponent
      ]
    })
  ],
  parameters: {
    designTokens: { prefix: '--p-password' },
    docs: {
      description: {
        component: `Поле ввода пароля с поддержкой индикатора надёжности и переключения видимости.

Шаблоны (передаются между тегами компонента):
- \`extraPasswordHeader\` — шапка панели надёжности
- \`extraPasswordFooter\` — подвал панели надёжности

\`\`\`typescript
import { ExtraPasswordComponent, ExtraPasswordHeaderDirective, ExtraPasswordFooterDirective } from '@cdek-it/angular-ui-kit';
\`\`\``
      }
    }
  },
  argTypes: {
    showFeedback: { control: 'boolean', description: 'Показывать индикатор надёжности пароля' },
    showMaskToggle: { control: 'boolean', description: 'Возможность показать/скрыть пароль' },
    placeholder: { control: 'text', description: 'Текст-подсказка' },
    size: { control: 'select', options: ['small', 'base', 'large', 'xlarge'], description: 'Размер поля' },
    variant: { control: 'select', options: ['filled', 'outlined'], description: 'Вариант отображения поля пароля' },
    fluid: { control: 'boolean', description: 'Растягивает поле на всю ширину контейнера' },
    label: { control: 'text', description: 'Текст лейбла поля' },
    labelPosition: {
      control: 'select',
      options: ['top', 'left'],
      if: { arg: 'floatLabel', truthy: false },
      description: 'Положение лейбла относительно поля (игнорируется при floatLabel=true)'
    },
    floatLabel: { control: 'boolean', description: 'Плавающая метка внутри поля (перекрывает labelPosition)' },
    caption: { control: 'text', description: 'Текст пояснения под полем' },
    captionSeverity: {
      control: 'select',
      options: ['base', 'success', 'warning', 'danger', 'info'],
      description: 'Тон подписи под полем: обычный, ошибка, успех, предупреждение'
    },
    requiredMark: { control: 'boolean', description: 'Показывает отметку обязательного поля' },
    clearable: {
      control: 'boolean',
      description: 'Показывает иконку очистки значения',
      if: { arg: 'readonly', truthy: false }
    },
    info: { control: 'text', description: 'Текст доп. информации в тултипе иконки ti-info-circle' },
    promptLabel: { control: 'text', description: 'Заголовок подсказки к паролю' },
    weakLabel: { control: 'text', description: 'Текст для слабого пароля' },
    mediumLabel: { control: 'text', description: 'Текст для среднего пароля' },
    strongLabel: { control: 'text', description: 'Текст для сильного пароля' },
    inputStyleClass: { control: 'text', description: 'CSS-класс нативного input' },
    ariaLabel: { control: 'text', description: 'Текст для скринридеров, если нет видимой подписи' },
    ariaLabelledBy: { control: 'text', description: 'id элемента, текст которого подписывает поле' },
    appendTo: { control: 'select', options: ['body', 'self'], description: 'Куда вставлять оверлей подсказки' },
    autofocus: { control: 'boolean', description: 'Ставит фокус на поле после первого рендера' },
    required: { control: 'boolean', description: 'Поле обязательное для заполнения' },
    name: { control: 'text', description: 'Имя поля в HTML-форме' },
    autocomplete: { control: 'text', description: 'Значение атрибута autocomplete нативного input' },
    maxLength: { control: 'number', description: 'Максимальная длина значения' },
    tabindex: { control: 'number', description: 'Порядок фокуса при навигации клавиатурой' },
    readonly: { control: 'boolean', description: 'Только для чтения: значение видно, но не редактируется' },
    onFocus: { control: false, description: 'Событие фокуса' },
    onBlur: { control: false, description: 'Событие потери фокуса' },
    onClear: { control: false, description: 'Событие очистки значения' },
    value: { control: 'text', description: 'Текущее значение поля' },
    disabled: { control: 'boolean', description: 'Отключённое состояние' },
    invalid: { control: 'boolean', description: 'Показывает состояние ошибки' },
    templateMode: {
      control: 'select',
      options: ['none', 'rules', 'header'],
      description: 'Режим работы с шаблоном поля'
    }
  },
  args: {
    showFeedback: true,
    showMaskToggle: true,
    placeholder: 'Password',
    size: 'base',
    variant: 'outlined',
    fluid: false,
    label: 'Label',
    labelPosition: 'top',
    floatLabel: false,
    caption: 'Caption',
    captionSeverity: 'base',
    requiredMark: true,
    clearable: false,
    info: 'Info',
    promptLabel: 'Введите пароль',
    weakLabel: 'Слабый',
    mediumLabel: 'Средний',
    strongLabel: 'Надёжный',
    inputStyleClass: undefined,
    ariaLabel: undefined,
    ariaLabelledBy: undefined,
    appendTo: 'body',
    autofocus: false,
    required: false,
    name: undefined,
    autocomplete: undefined,
    maxLength: undefined,
    tabindex: undefined,
    readonly: false,
    value: '',
    disabled: false,
    invalid: false,
    templateMode: 'none',
    onFocus: fn(),
    onBlur: fn(),
    onClear: fn()
  }
};

export default meta;

export {
  Default,
  Error,
  Disabled,
  Readonly,
  FloatLabel,
  Clearable,
  Fluid,
  ToggleMask,
  Feedback,
  Template,
  Header,
  LabelLeft
};

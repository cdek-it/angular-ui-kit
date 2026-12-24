import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import {
  ExtraInputTextComponent,
  ExtraInputTextLabelPosition,
  ExtraInputTextSize,
  ExtraInputTextType
} from '../../../../lib/components/inputtext/inputtext.component';
import type { ExtraCaptionSeverity } from '../../../../lib/components/caption/caption.component';
import { ExtraButtonComponent } from '../../../../lib/components/button/button.component';
import type { InputTextArgs } from './inputtext-source';

const template = `
<div class="flex flex-col gap-4" style="max-width: 480px">
  <extra-input-text
    [fluid]="fluid"
    [formControl]="email"
    [placeholder]="placeholder"
    [label]="label"
    [labelPosition]="labelPosition"
    [floatLabel]="floatLabel"
    [requiredMark]="requiredMark"
    [clearable]="clearable"
    [readonly]="readonly"
    [caption]="caption"
    [captionSeverity]="captionSeverity"
    [info]="info"
    [size]="size"
    [type]="type"
    [required]="required"
    [name]="name"
    [autocomplete]="autocomplete"
    [maxLength]="maxLength"
    [ariaLabel]="ariaLabel"
    [ariaLabelledBy]="ariaLabelledBy"
    [autofocus]="autofocus"
    [tabindex]="tabindex"
  ></extra-input-text>

  <div class="flex flex-wrap gap-2">
    <extra-button
      label="setValue()"
      variant="secondary"
      size="small"
      (click)="email.setValue('name@cdek.ru')"
    ></extra-button>
    <extra-button label="reset()" variant="secondary" size="small" (click)="email.reset()"></extra-button>
    <extra-button
      [label]="email.disabled ? 'enable()' : 'disable()'"
      variant="secondary"
      size="small"
      (click)="toggleDisabled()"
    ></extra-button>
  </div>

  <dl class="control-state">
    <dt>value</dt>
    <dd>{{ email.value | json }}</dd>
    <dt>status</dt>
    <dd>{{ email.status }}</dd>
    <dt>errors</dt>
    <dd>{{ email.errors ? (email.errors | json) : '—' }}</dd>
    <dt>touched</dt>
    <dd>{{ email.touched }}</dd>
    <dt>dirty</dt>
    <dd>{{ email.dirty }}</dd>
  </dl>
</div>
`;

const styles = `
.control-state {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 0.25rem 1rem;
  margin: 0;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  border: 1px solid color-mix(in srgb, currentColor 15%, transparent);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.8125rem;
}

.control-state dt {
  opacity: 0.6;
}

.control-state dd {
  margin: 0;
}
`;

@Component({
  selector: 'app-inputtext-reactive-forms',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraInputTextComponent, ExtraButtonComponent, ReactiveFormsModule, JsonPipe],
  template,
  styles
})
export class InputTextReactiveFormsComponent implements OnChanges {
  @Input() fluid = true;
  @Input() placeholder = 'name@cdek.ru';
  @Input() label = 'Email';
  @Input() labelPosition: ExtraInputTextLabelPosition = 'top';
  @Input() floatLabel = false;
  @Input() requiredMark = false;
  @Input() clearable = true;
  @Input() readonly = false;
  @Input() caption = 'Обязательное поле, формат email';
  @Input() captionSeverity: ExtraCaptionSeverity = 'base';
  @Input() info = '';
  @Input() size: ExtraInputTextSize = 'base';
  @Input() type: ExtraInputTextType = 'text';
  @Input() required = false;
  @Input() name: string | undefined;
  @Input() autocomplete: string | undefined;
  @Input() maxLength: number | undefined;
  @Input() ariaLabel: string | undefined;
  @Input() ariaLabelledBy: string | undefined;
  @Input() autofocus = false;
  @Input() tabindex: number | undefined;
  @Input() disabled = false;
  @Input() value = '';

  email = new FormControl('', [Validators.required, Validators.email]);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['value']) this.email.setValue(this.value ?? '');
    if (changes['disabled']) {
      if (this.disabled) this.email.disable();
      else this.email.enable();
    }
  }

  toggleDisabled(): void {
    if (this.email.disabled) this.email.enable();
    else this.email.disable();
  }
}

const escapeAttribute = (value: unknown): string =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');

function buildMarkup(args: Partial<InputTextArgs>): string {
  const attributes = ['[formControl]="email"'];
  for (const name of ['placeholder', 'label'] as const) {
    if (args[name]) attributes.push(`${name}="${escapeAttribute(args[name])}"`);
  }
  if (args.labelPosition && args.labelPosition !== 'top') attributes.push(`labelPosition="${args.labelPosition}"`);
  for (const name of ['floatLabel', 'requiredMark', 'clearable', 'readonly'] as const) {
    if (args[name]) attributes.push(`[${name}]="true"`);
  }
  if (args.caption) attributes.push(`caption="${escapeAttribute(args.caption)}"`);
  if (args.captionSeverity && args.captionSeverity !== 'base') {
    attributes.push(`captionSeverity="${args.captionSeverity}"`);
  }
  if (args.info) attributes.push(`info="${escapeAttribute(args.info)}"`);
  if (args.size && args.size !== 'base') attributes.push(`size="${args.size}"`);
  if (args.fluid) attributes.push('[fluid]="true"');
  if (args.type && args.type !== 'text') attributes.push(`type="${args.type}"`);
  if (args.required) attributes.push('[required]="true"');
  for (const name of ['name', 'autocomplete', 'ariaLabel', 'ariaLabelledBy'] as const) {
    if (args[name]) attributes.push(`${name}="${escapeAttribute(args[name])}"`);
  }
  if (args.maxLength != null) attributes.push(`[maxLength]="${args.maxLength}"`);
  if (args.autofocus) attributes.push('[autofocus]="true"');
  if (args.tabindex != null) attributes.push(`[tabindex]="${args.tabindex}"`);
  return '<extra-input-text\n' + attributes.map((attribute) => `  ${attribute}`).join('\n') + '\n></extra-input-text>';
}

const NAMES = [
  'fluid',
  'placeholder',
  'label',
  'labelPosition',
  'floatLabel',
  'requiredMark',
  'clearable',
  'readonly',
  'caption',
  'captionSeverity',
  'info',
  'size',
  'type',
  'required',
  'name',
  'autocomplete',
  'maxLength',
  'ariaLabel',
  'ariaLabelledBy',
  'autofocus',
  'tabindex',
  'disabled',
  'value'
];

export const ReactiveForms: StoryObj<InputTextArgs> = {
  name: 'ReactiveForms',
  args: {
    fluid: true,
    label: 'Email',
    placeholder: 'name@cdek.ru',
    caption: 'Обязательное поле, формат email',
    clearable: true,
    requiredMark: false,
    info: ''
  },
  render: (args) => ({
    props: args,
    template: `<app-inputtext-reactive-forms
${NAMES.map((name) => `  [${name}]="${name}"`).join('\n')}
></app-inputtext-reactive-forms>`
  }),
  parameters: {
    controls: { exclude: ['invalid'] },
    docs: {
      description: {
        story:
          'Компонент реализует ControlValueAccessor, поэтому `[formControl]` работает в обе стороны. Ввод с клавиатуры и очистка иконкой × пишут значение в контрол (value, dirty), blur помечает его touched, а `setValue()`, `reset()`, `disable()` / `enable()` со стороны формы обновляют само поле. Состояние invalid берётся из NgControl — красная рамка появляется по Validators, без отдельного пропа.'
      },
      source: {
        language: 'html',
        transform: (_code: string, context: { args: InputTextArgs }) => buildMarkup(context.args)
      }
    }
  }
};

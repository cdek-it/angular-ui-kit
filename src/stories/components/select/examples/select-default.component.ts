import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges, ViewEncapsulation } from '@angular/core';
import { FormControl, ReactiveFormsModule, ValidationErrors } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import {
  ExtraSelectComponent,
  ExtraSelectLabelPosition,
  ExtraSelectSize
} from '../../../../lib/components/select/select.component';
import type { ExtraCaptionSeverity } from '../../../../lib/components/caption/caption.component';
import { SELECT_INPUTS, SelectArgs, selectOptions, selectSourceTransform } from './select-source';

/** `invalid` показывает визуальное состояние, а не результат правила: с Validators.required
 *  поле становится валидным сразу после выбора и переключатель перестаёт что-либо менять. */
const alwaysInvalid = (): ValidationErrors => ({ invalid: true });

const template = `
<extra-select
  [formControl]="control"
  [options]="items"
  [label]="label"
  [labelPosition]="labelPosition"
  [floatLabel]="floatLabel"
  [caption]="caption"
  [captionSeverity]="captionSeverity"
  [info]="info"
  [placeholder]="placeholder"
  [size]="size"
  [editable]="editable"
  [clearable]="clearable"
  [showCheckmark]="showCheckmark"
  [showFilter]="showFilter"
  [readonly]="readonly"
  [loading]="loading"
  [fluid]="fluid"
  [required]="required"
  [group]="group"
  [optionLabel]="optionLabel"
  [optionValue]="optionValue"
  [optionDisabled]="optionDisabled"
  [optionGroupLabel]="group ? (optionGroupLabel ?? 'name') : optionGroupLabel"
  [optionGroupChildren]="optionGroupChildren"
  [ariaLabel]="ariaLabel"
  [ariaLabelledBy]="ariaLabelledBy"
  [autofocus]="autofocus"
  [tabindex]="tabindex"
  [appendTo]="appendTo"
  [emptyMessage]="emptyMessage"
  [emptyFilterMessage]="emptyFilterMessage"
  [checkmarkIcon]="checkmarkIcon"
  [inputId]="inputId"
></extra-select>
`;

/** Фиксирует ширину поля шириной референса Figma (272px). encapsulation: None — стили должны
 *  действовать на PrimeNG-разметку внутри extra-select. */
@Component({
  selector: 'app-select-default',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  imports: [ExtraSelectComponent, ReactiveFormsModule],
  host: { '[class.select-story-fix]': '!fluid' },
  template,
  styles: `
    app-select-default {
      display: block;
    }

    app-select-default.select-story-fix {
      width: 272px;
      max-width: 100%;
    }

    app-select-default.select-story-fix .p-select {
      width: 100%;
    }
  `
})
export class SelectDefaultComponent implements OnChanges {
  @Input() label = '';
  @Input() labelPosition: ExtraSelectLabelPosition = 'top';
  @Input() floatLabel = false;
  @Input() caption = '';
  @Input() captionSeverity: ExtraCaptionSeverity = 'base';
  @Input() info = '';
  @Input() placeholder = '';
  @Input() size: ExtraSelectSize = 'base';
  @Input() editable = false;
  @Input() clearable = false;
  @Input() showCheckmark = true;
  @Input() showFilter = false;
  @Input() readonly = false;
  @Input() loading = false;
  @Input() fluid = false;
  @Input() required = false;
  @Input() group = false;
  @Input() optionLabel: string | undefined;
  @Input() optionValue: string | undefined;
  @Input() optionDisabled: string | undefined;
  @Input() optionGroupLabel: string | undefined;
  @Input() optionGroupChildren = 'items';
  @Input() ariaLabel: string | undefined;
  @Input() ariaLabelledBy: string | undefined;
  @Input() autofocus = false;
  @Input() tabindex: number | undefined;
  @Input() appendTo: any = 'body';
  @Input() emptyMessage = 'Нет данных';
  @Input() emptyFilterMessage = 'Результаты не найдены';
  @Input() checkmarkIcon = 'ea5e';
  @Input() inputId: string | undefined;
  @Input() options: any[] | undefined;
  /** invalid и disabled — не входы компонента: они задаются состоянием контрола. */
  @Input() invalid = false;
  @Input() disabled = false;
  @Input() value: SelectArgs['value'] = null;

  /** Контрол живёт между сменами Controls: выбор пользователя не сбрасывается, пока не изменится сам arg value. */
  readonly control = new FormControl<SelectArgs['value']>(null);

  get items(): any[] {
    return selectOptions(this);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['value']) this.control.setValue(this.value ?? null);
    if (changes['disabled']) {
      if (this.disabled) this.control.disable();
      else this.control.enable();
    }
    if (changes['invalid']) {
      this.control.setValidators(this.invalid ? [alwaysInvalid] : []);
      this.control.updateValueAndValidity({ emitEvent: false });
      if (this.invalid) this.control.markAsTouched();
      else this.control.markAsUntouched();
    }
  }
}

/** Биндит только заданные Controls: незаданные входы остаются со значениями по умолчанию компонента. */
export const selectRender = (args: Record<string, unknown>) => {
  const names = [...SELECT_INPUTS, 'options', 'invalid', 'disabled', 'value'].filter(
    (name) => args[name] !== undefined
  );
  return {
    props: args,
    template: `<app-select-default ${names.map((name) => `[${name}]="${name}"`).join(' ')}></app-select-default>`
  };
};

export const selectSource = (selector: string, className: string) => ({
  language: 'ts',
  transform: selectSourceTransform({ selector, className })
});

export const Default: StoryObj<SelectArgs> = {
  name: 'Default',
  render: (args) => selectRender(args),
  parameters: {
    docs: {
      description: {
        story:
          'Базовый пример компонента. Используйте Controls для интерактивного изменения пропсов; disabled и invalid — не входы компонента и задаются состоянием FormControl.'
      },
      source: selectSource('app-select-default', 'SelectDefaultComponent')
    }
  }
};

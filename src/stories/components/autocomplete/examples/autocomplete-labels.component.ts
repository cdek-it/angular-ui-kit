import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import {
  ExtraAutoCompleteComponent,
  ExtraAutoCompleteLabelPosition
} from '../../../../lib/components/autocomplete/autocomplete.component';

const CITIES = ['Новосибирск', 'Москва', 'Санкт-Петербург', 'Екатеринбург', 'Казань'];

const template = `
<extra-auto-complete
  [formControl]="control"
  [suggestions]="filtered"
  (completeMethod)="search($event)"
  [labelPosition]="labelPosition"
  [floatLabel]="floatLabel"
  label="Лейбл"
  placeholder="Начните ввод..."
  info="Дополнительная информация в тултипе"
  caption="Пояснение под полем"
></extra-auto-complete>
`;

@Component({
  selector: 'app-autocomplete-labels',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraAutoCompleteComponent, ReactiveFormsModule],
  template
})
export class AutoCompleteLabelsComponent {
  @Input() labelPosition: ExtraAutoCompleteLabelPosition = 'top';
  @Input() floatLabel = false;
  control = new FormControl<string | null>(null);
  filtered: string[] = [];

  search(event: { query: string }): void {
    this.filtered = CITIES.filter((c) => c.toLowerCase().includes((event.query || '').toLowerCase()));
  }
}

const snippet = (attributes: string): string => `
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ExtraAutoCompleteComponent } from '@cdek-it/angular-ui-kit';

@Component({
  standalone: true,
  imports: [ExtraAutoCompleteComponent, ReactiveFormsModule],
  template: \`
    <extra-auto-complete
      [formControl]="control"
      [suggestions]="filtered"
      (completeMethod)="search($event)"
${attributes}
    ></extra-auto-complete>
  \`,
})
export class AutoCompleteLabelsExample {
  control = new FormControl<string | null>(null);
  filtered: string[] = [];

  search(event: { query: string }): void {
    this.filtered = ['Новосибирск', 'Москва'].filter((city) =>
      city.toLowerCase().includes((event.query || '').toLowerCase())
    );
  }
}
`;

export const Labels: StoryObj = {
  render: () => ({
    props: { labelPosition: 'top', floatLabel: false },
    template: `<app-autocomplete-labels [labelPosition]="labelPosition" [floatLabel]="floatLabel"></app-autocomplete-labels>`
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'Положения лейбла (labelPosition): top — сверху (по умолчанию), left — слева от поля; floatLabel — плавающий лейбл внутри поля. Info показывается иконкой ti-info-circle с тултипом, caption — пояснение под полем.'
      },
      source: {
        language: 'ts',
        code: snippet(`      label="Лейбл"
      placeholder="Начните ввод..."
      info="Дополнительная информация в тултипе"
      caption="Пояснение под полем"`)
      }
    }
  }
};

export const LabelLeft: StoryObj = {
  render: () => ({
    props: { labelPosition: 'left', floatLabel: false },
    template: `<app-autocomplete-labels [labelPosition]="labelPosition" [floatLabel]="floatLabel"></app-autocomplete-labels>`
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      source: {
        language: 'ts',
        code: snippet(`      label="Лейбл"
      labelPosition="left"
      placeholder="Начните ввод..."
      info="Дополнительная информация в тултипе"
      caption="Пояснение под полем"`)
      }
    }
  }
};

export const FloatLabel: StoryObj = {
  render: () => ({
    props: { labelPosition: 'top', floatLabel: true },
    template: `<app-autocomplete-labels [labelPosition]="labelPosition" [floatLabel]="floatLabel"></app-autocomplete-labels>`
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      source: {
        language: 'ts',
        code: snippet(`      label="Лейбл"
      [floatLabel]="true"
      placeholder="Начните ввод..."
      info="Дополнительная информация в тултипе"
      caption="Пояснение под полем"`)
      }
    }
  }
};

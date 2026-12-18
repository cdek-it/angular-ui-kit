import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import { ExtraTextareaComponent } from '../../../../lib/components/textarea/textarea.component';

const template = `
<div class="flex flex-col gap-4">
  <extra-textarea [formControl]="control" size="small" placeholder="Введите текст..."></extra-textarea>
  <extra-textarea [formControl]="control" placeholder="Введите текст..."></extra-textarea>
  <extra-textarea [formControl]="control" size="large" placeholder="Введите текст..."></extra-textarea>
  <extra-textarea [formControl]="control" size="xlarge" placeholder="Введите текст..."></extra-textarea>
</div>
`;
const styles = '';

@Component({
  selector: 'app-textarea-sizes',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraTextareaComponent, ReactiveFormsModule],
  template,
  styles
})
export class TextareaSizesComponent {
  control = new FormControl('');
}

export const Sizes: StoryObj = {
  name: 'Sizes',
  render: () => ({
    template: `<app-textarea-sizes></app-textarea-sizes>`
  }),
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: 'Все доступные размеры компонента: small, base, large, xlarge.'
      },
      source: {
        language: 'ts',
        code: `
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ExtraTextareaComponent } from '@cdek-it/angular-ui-kit';

@Component({
  selector: 'app-textarea-sizes',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ExtraTextareaComponent, ReactiveFormsModule],
  template: \`${template}\`
})
export class TextareaSizesComponent {
  control = new FormControl('');
}
        `
      }
    }
  }
};

import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { StoryObj } from '@storybook/angular';
import { ExtraTextareaComponent } from '../../../../lib/components/textarea/textarea.component';

export const FloatLabelStory: StoryObj = {
  name: 'FloatLabel',
  render: (args) => {
    const control = new FormControl('');
    const { invalid, ...rest } = args as Record<string, unknown>;
    return {
      props: { ...rest, control },
      template: `<extra-textarea [formControl]="control" label="Комментарий" [floatLabel]="true" [clearable]="clearable" [rows]="2"></extra-textarea>`
    };
  },
  args: {
    clearable: false
  },
  argTypes: {
    clearable: {
      control: 'boolean',
      description: 'Показывает иконку очистки поверх float-лейбла',
      table: {
        category: 'Свойства',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' }
      }
    }
  },
  decorators: [
    (story: any) => ({
      ...story(),
      moduleMetadata: {
        imports: [ExtraTextareaComponent, ReactiveFormsModule]
      }
    })
  ],
  parameters: {
    docs: {
      description: {
        story: '`[floatLabel]="true"` — лейбл всплывает над полем при фокусе/значении, независимо от `labelPosition`.'
      },
      source: {
        language: 'html',
        code: `<extra-textarea
  [formControl]="control"
  label="Комментарий"
  [floatLabel]="true"
  [clearable]="false"
  [rows]="2"
></extra-textarea>`
      }
    }
  }
};

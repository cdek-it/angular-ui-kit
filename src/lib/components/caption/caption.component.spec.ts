import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExtraCaptionComponent, ExtraCaptionSeverity } from './caption.component';

describe('ExtraCaptionComponent', () => {
  let fixture: ComponentFixture<ExtraCaptionComponent>;
  let host: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ExtraCaptionComponent],
      providers: [provideZonelessChangeDetection()]
    });
    fixture = TestBed.createComponent(ExtraCaptionComponent);
    host = fixture.nativeElement;
  });

  async function render(severity: ExtraCaptionSeverity, showIcon = true): Promise<void> {
    fixture.componentRef.setInput('severity', severity);
    fixture.componentRef.setInput('showIcon', showIcon);
    fixture.detectChanges();
    await fixture.whenStable();
  }

  it('severity задаёт статус и иконку', async () => {
    await render('danger');

    expect(host.getAttribute('data-severity')).toBe('danger');
    expect(host.querySelector('.ti')?.className).toContain('ti-circle-x');
  });

  it('showIcon=false скрывает иконку', async () => {
    await render('base', false);

    expect(host.querySelector('.ti')).toBeNull();
    expect(host.getAttribute('data-severity')).toBe('base');
  });
});

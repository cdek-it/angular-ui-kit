import { afterNextRender, ChangeDetectionStrategy, Component, ElementRef, HostListener, Input, inject } from '@angular/core';
import { BreadCrumbStyle } from 'primeng/breadcrumb';
import { ExtraMenuItem } from '@cdek-it/angular-ui-kit/shared';

export type ExtraBreadcrumbItemType = 'link' | 'page' | 'ellipsis' | 'dropdown';

export interface ExtraBreadcrumbItem extends ExtraMenuItem {
  /** Тип элемента. По умолчанию: последний без url/command — текущая страница, остальные — ссылки. */
  type?: ExtraBreadcrumbItemType;
  /** Пункты меню для type="dropdown" и скрытые уровни для type="ellipsis". */
  items?: ExtraBreadcrumbItem[];
  /** Доступное имя для ellipsis-кнопки. */
  ariaLabel?: string;
  /** Иконка сепаратора после этого элемента. */
  separatorIcon?: string;
}

@Component({
  selector: 'extra-breadcrumb',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [BreadCrumbStyle],

  template: `
    <nav class="extra-breadcrumb" [attr.aria-label]="ariaLabel">
      <ol class="extra-breadcrumb-list">
        @for (item of viewItems; track $index; let i = $index; let last = $last) {
          <li class="extra-breadcrumb-item">
            @switch (resolvedType(item, last)) {
              @case ('page') {
                <span class="extra-breadcrumb-page" aria-current="page">
                  @if (item.icon) {
                    <i class="ti extra-breadcrumb-icon {{ item.icon }}" aria-hidden="true"></i>
                  }
                  @if (item.label) {
                    <span class="extra-breadcrumb-label">{{ item.label }}</span>
                  }
                </span>
              }
              @case ('ellipsis') {
                <span class="extra-breadcrumb-dropdown">
                  <button
                    type="button"
                    class="extra-breadcrumb-ellipsis"
                    aria-haspopup="menu"
                    [attr.aria-label]="item.ariaLabel || 'Показать скрытые разделы'"
                    [attr.aria-expanded]="openIndex === $index"
                    (click)="toggle($index, $event)"
                  >
                    <i class="ti ti-dots extra-breadcrumb-icon" aria-hidden="true"></i>
                  </button>
                  @if (openIndex === $index) {
                    <ul class="extra-breadcrumb-menu" role="menu">
                      @for (hidden of item.items || []; track $index) {
                        <li role="none">
                          <a
                            class="extra-breadcrumb-menu-item"
                            role="menuitem"
                            [href]="hidden.url || null"
                            [attr.aria-disabled]="hidden.disabled || null"
                            [class.is-disabled]="hidden.disabled"
                            (click)="onMenuClick($event, hidden)"
                          >
                            @if (hidden.icon) {
                              <i class="ti extra-breadcrumb-icon {{ hidden.icon }}" aria-hidden="true"></i>
                            }
                            <span>{{ hidden.label }}</span>
                          </a>
                        </li>
                      }
                    </ul>
                  }
                </span>
              }
              @case ('dropdown') {
                <span class="extra-breadcrumb-dropdown">
                  <button
                    type="button"
                    class="extra-breadcrumb-dropdown-trigger"
                    aria-haspopup="menu"
                    [disabled]="!!item.disabled"
                    [attr.aria-expanded]="openIndex === $index"
                    (click)="toggle($index, $event)"
                  >
                    @if (item.icon) {
                      <i class="ti extra-breadcrumb-icon {{ item.icon }}" aria-hidden="true"></i>
                    }
                    @if (item.label) {
                      <span class="extra-breadcrumb-label">{{ item.label }}</span>
                    }
                    <i class="ti ti-chevron-down extra-breadcrumb-icon extra-breadcrumb-chevron" aria-hidden="true"></i>
                  </button>
                  @if (openIndex === $index) {
                    <ul class="extra-breadcrumb-menu" role="menu">
                      @for (child of item.items || []; track $index) {
                        <li role="none">
                          <a
                            class="extra-breadcrumb-menu-item"
                            role="menuitem"
                            [href]="child.url || null"
                            [attr.aria-disabled]="child.disabled || null"
                            [class.is-disabled]="child.disabled"
                            (click)="onMenuClick($event, child)"
                          >
                            @if (child.icon) {
                              <i class="ti extra-breadcrumb-icon {{ child.icon }}" aria-hidden="true"></i>
                            }
                            <span>{{ child.label }}</span>
                          </a>
                        </li>
                      }
                    </ul>
                  }
                </span>
              }
              @default {
                <a
                  class="extra-breadcrumb-link"
                  [href]="item.url || null"
                  [attr.target]="item.target || null"
                  [attr.aria-disabled]="item.disabled || null"
                  [attr.tabindex]="item.disabled ? -1 : null"
                  [class.is-disabled]="item.disabled"
                  (click)="onItemClick($event, item)"
                >
                  @if (item.icon) {
                    <i class="ti extra-breadcrumb-icon {{ item.icon }}" aria-hidden="true"></i>
                  }
                  @if (item.label) {
                    <span class="extra-breadcrumb-label">{{ item.label }}</span>
                  }
                </a>
              }
            }
          </li>
          @if (!last) {
            <li class="extra-breadcrumb-separator" role="presentation" aria-hidden="true">
              <i class="ti extra-breadcrumb-icon {{ item.separatorIcon || separatorIcon }}"></i>
            </li>
          }
        }
      </ol>
    </nav>
  `
})
export class ExtraBreadcrumbComponent {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  constructor() {
    // Загружаем CSS и переменные компонента из пресета (p-breadcrumb в разметке не используется).
    const style = inject(BreadCrumbStyle);
    afterNextRender(() => {
      const theme = style.getComponentTheme({}) as { css?: string; style?: string } | undefined;
      if (theme?.css) style.load(theme.css, { name: 'breadcrumb-variables' });
      if (theme?.style) style.loadStyle({ name: 'breadcrumb-style' }, theme.style);
    });
  }

  /** Элементы пути; последний без url/command становится текущей страницей. */
  @Input() model: ExtraBreadcrumbItem[] = [];

  /** Элемент «Домой». */
  @Input() home: ExtraBreadcrumbItem | undefined = undefined;

  /** Иконка сепаратора по умолчанию. */
  @Input() separatorIcon = 'ti ti-chevron-right';

  /** Сворачивает середину пути через ellipsis, если элементов больше maxItems. */
  @Input() maxItems: number | undefined = undefined;

  /** Доступное имя навигации. */
  @Input() ariaLabel = 'Хлебные крошки';

  protected openIndex: number | null = null;

  get viewItems(): ExtraBreadcrumbItem[] {
    const items = [...(this.home ? [this.home] : []), ...this.model];
    if (this.maxItems && this.maxItems > 1 && items.length > this.maxItems) {
      const hidden = items.slice(1, items.length - (this.maxItems - 1));
      return [items[0], { type: 'ellipsis', items: hidden }, ...items.slice(items.length - (this.maxItems - 1))];
    }
    return items;
  }

  protected resolvedType(item: ExtraBreadcrumbItem, last: boolean): ExtraBreadcrumbItemType {
    if (item.type) return item.type;
    if (item.items?.length) return 'dropdown';
    if (last && !item.url && !item.command) return 'page';
    return 'link';
  }

  protected toggle(index: number, event: Event): void {
    event.stopPropagation();
    this.openIndex = this.openIndex === index ? null : index;
  }

  protected onMenuClick(event: Event, item: ExtraBreadcrumbItem): void {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    item.command?.({ originalEvent: event, item });
    this.openIndex = null;
  }

  protected onItemClick(event: Event, item: ExtraBreadcrumbItem): void {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    item.command?.({ originalEvent: event, item });
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    if (!this.elementRef.nativeElement.contains(event.target as Node)) this.openIndex = null;
  }
}

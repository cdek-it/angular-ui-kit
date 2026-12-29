import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, HostListener, Input, OnChanges, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Breadcrumb } from 'primeng/breadcrumb';
import { PrimeTemplate } from 'primeng/api';
import { ExtraMenuItem } from '@cdek-it/angular-ui-kit/shared';

export type ExtraBreadcrumbItemType = 'link' | 'page' | 'ellipsis' | 'dropdown';

export interface ExtraBreadcrumbItem extends ExtraMenuItem {
  /** Тип элемента. По умолчанию: последний без url/command — текущая страница, остальные — ссылки. */
  type?: ExtraBreadcrumbItemType;
  /** Пункты меню для type="dropdown" и скрытые уровни для type="ellipsis". */
  items?: ExtraBreadcrumbItem[];
  /** Доступное имя для ellipsis-кнопки. */
  ariaLabel?: string;
}

interface BreadcrumbViewItem extends ExtraBreadcrumbItem {
  __type: ExtraBreadcrumbItemType;
  __source: ExtraBreadcrumbItem;
  __key: string;
}

@Component({
  selector: 'extra-breadcrumb',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Breadcrumb, PrimeTemplate, NgTemplateOutlet, RouterLink, RouterLinkActive],

  template: `
    <p-breadcrumb [model]="primeItems" [home]="primeHome" [homeAriaLabel]="ariaLabel" [pt]="pt">
      <ng-template pTemplate="item" let-item>
        @switch (viewType(item)) {
          @case ('page') {
            <span class="p-breadcrumb-item-link extra-breadcrumb-page" aria-current="page">
              @if (item.icon) {
                <i class="ti extra-breadcrumb-icon p-breadcrumb-item-icon {{ item.icon }}" aria-hidden="true"></i>
              }
              @if (item.label) {
                <span class="extra-breadcrumb-label p-breadcrumb-item-label">{{ item.label }}</span>
              }
            </span>
          }
          @case ('ellipsis') {
            <span class="extra-breadcrumb-dropdown">
              <button
                type="button"
                class="p-breadcrumb-item-link extra-breadcrumb-ellipsis"
                aria-haspopup="menu"
                [attr.aria-label]="item.ariaLabel || 'Показать скрытые разделы'"
                [attr.aria-expanded]="openIndex === menuKey(item)"
                [attr.aria-controls]="openIndex === menuKey(item) ? 'extra-breadcrumb-menu-' + menuKey(item) : null"
                (click)="toggle(item, $event)"
                (keydown)="onTriggerKeydown($event, item)"
              >
                <i class="ti ti-dots extra-breadcrumb-icon" aria-hidden="true"></i>
              </button>
              @if (openIndex === menuKey(item)) {
                <ul
                  class="extra-breadcrumb-menu"
                  role="menu"
                  [attr.id]="'extra-breadcrumb-menu-' + menuKey(item)"
                  [attr.data-menu-index]="menuKey(item)"
                  (keydown)="onMenuKeydown($event, item)"
                >
                  @for (hidden of visibleChildren(item); track $index) {
                    <li role="none">
                      <ng-container
                        [ngTemplateOutlet]="anchorTpl"
                        [ngTemplateOutletContext]="{ $implicit: hidden, menu: true }"
                      ></ng-container>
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
                class="p-breadcrumb-item-link extra-breadcrumb-dropdown-trigger"
                aria-haspopup="menu"
                [disabled]="!!item.disabled"
                [attr.aria-expanded]="openIndex === menuKey(item)"
                [attr.aria-controls]="openIndex === menuKey(item) ? 'extra-breadcrumb-menu-' + menuKey(item) : null"
                (click)="toggle(item, $event)"
                (keydown)="onTriggerKeydown($event, item)"
              >
                @if (item.icon) {
                  <i class="ti extra-breadcrumb-icon p-breadcrumb-item-icon {{ item.icon }}" aria-hidden="true"></i>
                }
                @if (item.label) {
                  <span class="extra-breadcrumb-label p-breadcrumb-item-label">{{ item.label }}</span>
                }
                <i class="ti ti-chevron-down extra-breadcrumb-icon extra-breadcrumb-chevron" aria-hidden="true"></i>
              </button>
              @if (openIndex === menuKey(item)) {
                <ul
                  class="extra-breadcrumb-menu"
                  role="menu"
                  [attr.id]="'extra-breadcrumb-menu-' + menuKey(item)"
                  [attr.data-menu-index]="menuKey(item)"
                  (keydown)="onMenuKeydown($event, item)"
                >
                  @for (child of visibleChildren(item); track $index) {
                    <li role="none">
                      <ng-container
                        [ngTemplateOutlet]="anchorTpl"
                        [ngTemplateOutletContext]="{ $implicit: child, menu: true }"
                      ></ng-container>
                    </li>
                  }
                </ul>
              }
            </span>
          }
          @default {
            <ng-container [ngTemplateOutlet]="anchorTpl" [ngTemplateOutletContext]="{ $implicit: item, menu: false }"></ng-container>
          }
        }
      </ng-template>

      <ng-template pTemplate="separator">
        <i class="ti {{ separatorIcon }} p-breadcrumb-separator-icon extra-breadcrumb-separator-icon" aria-hidden="true"></i>
      </ng-template>
    </p-breadcrumb>

    <ng-template #anchorTpl let-item let-menu="menu">
      @if (item.routerLink) {
        <a
          [class]="'p-breadcrumb-item-link ' + (menu ? 'extra-breadcrumb-menu-item' : 'extra-breadcrumb-link')"
          [attr.role]="menu ? 'menuitem' : null"
          [routerLink]="item.disabled ? null : item.routerLink"
          routerLinkActive="p-menuitem-link-active"
          [routerLinkActiveOptions]="item.routerLinkActiveOptions || { exact: false }"
          [queryParams]="item.queryParams"
          [fragment]="item.fragment"
          [queryParamsHandling]="item.queryParamsHandling"
          [preserveFragment]="item.preserveFragment"
          [skipLocationChange]="item.skipLocationChange"
          [replaceUrl]="item.replaceUrl"
          [state]="item.state"
          [attr.target]="item.target || null"
          [attr.aria-disabled]="item.disabled || null"
          [attr.tabindex]="linkTabindex(item, menu)"
          [attr.title]="item.title || null"
          [attr.id]="item.id || null"
          [class.is-disabled]="!!item.disabled"
          (click)="onAnchorClick($event, item, menu)"
          (keydown.enter)="onAnchorKeydown($event, item, menu)"
          (keydown.space)="onAnchorKeydown($event, item, menu)"
        >
          @if (item.icon) {
            <i class="ti extra-breadcrumb-icon p-breadcrumb-item-icon {{ item.icon }}" aria-hidden="true"></i>
          }
          @if (menu) {
            <span>{{ item.label }}</span>
          } @else if (item.label) {
            <span class="extra-breadcrumb-label p-breadcrumb-item-label">{{ item.label }}</span>
          }
        </a>
      } @else {
        <a
          [class]="'p-breadcrumb-item-link ' + (menu ? 'extra-breadcrumb-menu-item' : 'extra-breadcrumb-link')"
          [attr.role]="menu ? 'menuitem' : null"
          [attr.href]="item.url || null"
          [attr.target]="item.target || null"
          [attr.aria-disabled]="item.disabled || null"
          [attr.tabindex]="linkTabindex(item, menu)"
          [attr.title]="item.title || null"
          [attr.id]="item.id || null"
          [class.is-disabled]="!!item.disabled"
          (click)="onAnchorClick($event, item, menu)"
          (keydown.enter)="onAnchorKeydown($event, item, menu)"
          (keydown.space)="onAnchorKeydown($event, item, menu)"
        >
          @if (item.icon) {
            <i class="ti extra-breadcrumb-icon p-breadcrumb-item-icon {{ item.icon }}" aria-hidden="true"></i>
          }
          @if (menu) {
            <span>{{ item.label }}</span>
          } @else if (item.label) {
            <span class="extra-breadcrumb-label p-breadcrumb-item-label">{{ item.label }}</span>
          }
        </a>
      }
    </ng-template>
  `
})
export class ExtraBreadcrumbComponent implements OnChanges {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private lastTrigger: HTMLElement | null = null;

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

  protected primeHome: ExtraBreadcrumbItem | undefined;
  protected primeItems: ExtraBreadcrumbItem[] | undefined = [];
  protected pt: { root: Record<string, string> } = { root: {} };
  protected openIndex: string | null = null;

  ngOnChanges(): void {
    this.rebuildView();
    this.pt = { root: this.ariaLabel ? { 'aria-label': this.ariaLabel } : {} };
  }

  protected viewType(item: ExtraBreadcrumbItem): ExtraBreadcrumbItemType {
    return (item as Partial<BreadcrumbViewItem>).__type ?? 'link';
  }

  protected visibleChildren(item: ExtraBreadcrumbItem): ExtraBreadcrumbItem[] {
    return (item.items || []).filter((child) => child.visible !== false);
  }

  protected menuKey(item: ExtraBreadcrumbItem): string {
    return (item as Partial<BreadcrumbViewItem>).__key ?? '0';
  }

  protected linkTabindex(item: ExtraBreadcrumbItem, menu: boolean): number {
    if (item.disabled || menu) return -1;
    const tabindex = Number(item.tabindex);
    return Number.isFinite(tabindex) ? tabindex : 0;
  }

  protected toggle(item: ExtraBreadcrumbItem, event: Event): void {
    event.stopPropagation();
    const key = this.menuKey(item);

    if (this.openIndex === key) {
      this.closeMenu();
      return;
    }

    this.openMenu(key, event.currentTarget as HTMLElement | null, 0);
  }

  protected onTriggerKeydown(event: KeyboardEvent, item: ExtraBreadcrumbItem): void {
    const trigger = event.currentTarget as HTMLElement;
    const key = this.menuKey(item);

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();

      if (this.openIndex === key) {
        this.focusMenuItem(key, event.key === 'ArrowDown' ? 0 : -1);
      } else {
        this.openMenu(key, trigger, event.key === 'ArrowDown' ? 0 : -1);
      }
      return;
    }

    if (event.key === 'Escape' && this.openIndex === key) {
      event.preventDefault();
      this.closeMenu();
      trigger.focus();
    }
  }

  protected onMenuKeydown(event: KeyboardEvent, item: ExtraBreadcrumbItem): void {
    const menu = event.currentTarget as HTMLElement;
    const key = this.menuKey(item);

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.focusMenuItem(key, this.currentMenuItemIndex(menu) + 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.focusMenuItem(key, this.currentMenuItemIndex(menu) - 1);
        break;
      case 'Home':
        event.preventDefault();
        this.focusMenuItem(key, 0);
        break;
      case 'End':
        event.preventDefault();
        this.focusMenuItem(key, -1);
        break;
      case 'Escape':
      case 'Tab':
        event.preventDefault();
        this.closeMenuAndFocusTrigger(menu);
        break;
    }
  }

  protected onAnchorClick(event: Event, item: ExtraBreadcrumbItem, menu: boolean): void {
    const source = this.sourceItem(item);

    if (menu) {
      this.onMenuClick(event, source);
      return;
    }

    this.onItemClick(event, source);
  }

  protected onAnchorKeydown(event: Event, item: ExtraBreadcrumbItem, menu: boolean): void {
    const source = this.sourceItem(item);
    if (source.routerLink || source.url) return;
    event.preventDefault();

    if (menu) {
      this.onMenuClick(event, source);
      return;
    }

    this.onItemClick(event, source);
  }

  protected onMenuClick(event: Event, item: ExtraBreadcrumbItem): void {
    if (item.disabled) {
      event.preventDefault();
      return;
    }

    item.command?.({ originalEvent: event, item });
    const trigger = this.lastTrigger;
    this.closeMenu();

    if (!item.routerLink && !item.url) trigger?.focus();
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
    if (!this.elementRef.nativeElement.contains(event.target as Node)) this.closeMenu();
  }

  @HostListener('document:keydown.escape')
  onDocumentEscape(): void {
    if (this.openIndex === null) return;
    const trigger = this.lastTrigger;
    this.closeMenu();
    trigger?.focus();
  }

  private rebuildView(): void {
    const homeVisible = !!this.home && this.home.visible !== false;
    const all = [...(homeVisible ? [this.home!] : []), ...this.model.filter((item) => item.visible !== false)];

    let visibleAll: ExtraBreadcrumbItem[];

    if (this.maxItems && this.maxItems > 1 && all.length > this.maxItems) {
      const tailCount = this.maxItems - 1;
      const hidden = all.slice(1, all.length - tailCount);
      const tail = all.slice(all.length - tailCount);
      visibleAll = [all[0], { type: 'ellipsis', items: hidden, ariaLabel: 'Показать скрытые разделы' }, ...tail];
    } else {
      visibleAll = all;
    }

    const lastIndex = visibleAll.length - 1;
    const viewAll = visibleAll.map((item, index) => this.toViewItem(item, index === lastIndex, index));

    if (homeVisible && !viewAll[0].icon) {
      viewAll[0] = { ...viewAll[0], icon: 'ti ti-home' } as BreadcrumbViewItem;
    }

    this.primeHome = homeVisible ? viewAll[0] : undefined;
    const items = homeVisible ? viewAll.slice(1) : viewAll;
    this.primeItems = homeVisible && !items.length ? undefined : items;
  }

  private toViewItem(item: ExtraBreadcrumbItem, isLast: boolean, index: number): ExtraBreadcrumbItem {
    const source = this.sourceItem(item);
    const type = this.resolveType(source, isLast);
    return { ...source, __type: type, __source: source, __key: String(index) } as BreadcrumbViewItem;
  }

  private resolveType(item: ExtraBreadcrumbItem, isLast: boolean): ExtraBreadcrumbItemType {
    if (item.type) return item.type;
    if (this.visibleChildren(item).length) return 'dropdown';
    if (isLast && !item.url && !item.command && !item.routerLink) return 'page';
    return 'link';
  }

  private sourceItem(item: ExtraBreadcrumbItem): ExtraBreadcrumbItem {
    return (item as Partial<BreadcrumbViewItem>).__source ?? item;
  }

  private openMenu(key: string, trigger: HTMLElement | null, focusPosition: number): void {
    this.openIndex = key;
    this.lastTrigger = trigger;
    setTimeout(() => this.focusMenuItem(key, focusPosition));
  }

  private closeMenu(): void {
    this.openIndex = null;
    this.lastTrigger = null;
  }

  private closeMenuAndFocusTrigger(menu: HTMLElement): void {
    const trigger = menu.closest('.extra-breadcrumb-dropdown')?.querySelector<HTMLElement>('button') ?? this.lastTrigger;
    this.closeMenu();
    trigger?.focus();
  }

  private currentMenuItemIndex(menu: HTMLElement): number {
    return this.getMenuItems(menu).indexOf(document.activeElement as HTMLElement);
  }

  private getMenuItems(menu: HTMLElement | string): HTMLElement[] {
    const root = this.elementRef.nativeElement as HTMLElement;
    const menuElement: HTMLElement | null =
      typeof menu === 'string' ? root.querySelector<HTMLElement>(`[data-menu-index="${menu}"]`) : menu;

    if (!menuElement) return [];

    return Array.from(menuElement.querySelectorAll<HTMLElement>('[role="menuitem"]')).filter(
      (item) => item.getAttribute('aria-disabled') !== 'true'
    );
  }

  private focusMenuItem(key: string, position: number): void {
    const items = this.getMenuItems(key);
    if (!items.length) return;

    const normalized = ((position % items.length) + items.length) % items.length;
    items[normalized].focus();
  }
}

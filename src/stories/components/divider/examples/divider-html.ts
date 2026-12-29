export const dividerHtml = (args: Record<string, unknown>, content = ''): string => {
  const layout = (args['layout'] as string | undefined) ?? 'horizontal';
  const type = (args['type'] as string | undefined) ?? 'solid';
  const align =
    (layout === 'vertical'
      ? (args['verticalAlign'] as string | undefined)
      : (args['horizontalAlign'] as string | undefined)) ?? 'center';
  const attrs = [
    layout !== 'horizontal' ? `layout="${layout}"` : '',
    type !== 'solid' ? `type="${type}"` : '',
    align !== 'center' ? `align="${align}"` : ''
  ].filter(Boolean);

  return `<extra-divider${attrs.length ? ` ${attrs.join(' ')}` : ''}>${content ? `\n  ${content}\n` : ''}</extra-divider>`;
};

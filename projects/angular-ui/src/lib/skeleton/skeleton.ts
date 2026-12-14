import { Component, computed, input } from '@angular/core';

export type UiSkeletonShape = 'line' | 'circle' | 'block';

const SHAPES: Record<UiSkeletonShape, string> = {
  line: 'w-full h-3.5 rounded-full',
  circle: 'size-10 rounded-full',
  block: 'w-full h-24 rounded-xl',
};

@Component({
  selector: 'ui-skeleton',
  template: '',
  host: {
    '[class]': 'classes()',
    'aria-hidden': 'true',
  },
})
export class UiSkeleton {
  readonly shape = input<UiSkeletonShape>('line');

  protected readonly classes = computed(() => `block shrink-0 bg-fill animate-pulse motion-reduce:animate-none ${SHAPES[this.shape()]}`);
}

import { Service, signal } from '@angular/core';

export type ToastTone = 'success' | 'error' | 'info' | 'loading';
export type ToastResultTone = Exclude<ToastTone, 'loading'>;

export interface ToastAction {
  label: string;
  run?: () => void;
}

export interface ToastOptions {
  actions?: ToastAction[];
  icon?: boolean;
}

export interface Toast extends ToastOptions {
  id: number;
  tone: ToastTone;
  title: string;
  description?: string;
  leaving?: boolean;
}

export interface ToastPromiseMessages<T> {
  loading: string;
  success: string | ((value: T) => string);
  error: string | ((reason: unknown) => string);
}

export interface ToastAnnouncement {
  key: number;
  urgent: boolean;
  text: string;
}

interface ToastTimer {
  handle?: ReturnType<typeof setTimeout>;
  remaining: number;
  startedAt: number;
}

const EXIT_MS = 180;
const DURATION_MS: Record<ToastResultTone, number> = { success: 4000, info: 4000, error: 6000 };
const MAX_TOASTS = 3;

@Service()
export class ToastService {
  readonly toasts = signal<Toast[]>([]);
  readonly announcement = signal<ToastAnnouncement | null>(null);

  private nextId = 1;
  private nextKey = 1;
  private queue: Toast[] = [];
  private readonly timers = new Map<number, ToastTimer>();

  success(title: string, description?: string, options?: ToastOptions): number {
    return this.show('success', title, description, options);
  }

  error(title: string, description?: string, options?: ToastOptions): number {
    return this.show('error', title, description, options);
  }

  info(title: string, description?: string, options?: ToastOptions): number {
    return this.show('info', title, description, options);
  }

  loading(title: string, description?: string): number {
    return this.show('loading', title, description);
  }

  promise<T>(task: Promise<T>, messages: ToastPromiseMessages<T>): Promise<T> {
    const id = this.loading(messages.loading);
    const { success, error } = messages;

    task.then(
      (value) => this.update(id, 'success', typeof success === 'function' ? success(value) : success),
      (reason: unknown) => this.update(id, 'error', typeof error === 'function' ? error(reason) : error),
    );

    return task;
  }

  update(id: number, tone: ToastResultTone, title: string, description?: string): void {
    const current = this.toasts().find((toast) => toast.id === id && !toast.leaving);
    if (!current) return;

    const next = { ...current, tone, title, description };
    this.toasts.update((list) => list.map((toast) => (toast.id === id ? next : toast)));
    this.announce(next);

    if (!next.actions?.length) {
      this.startTimer(id, DURATION_MS[tone]);
    }
  }

  dismiss(id: number): void {
    this.queue = this.queue.filter((toast) => toast.id !== id);
    if (!this.toasts().some((toast) => toast.id === id && !toast.leaving)) return;

    this.clearTimer(id);
    this.toasts.update((list) => list.map((toast) => (toast.id === id ? { ...toast, leaving: true } : toast)));

    setTimeout(() => {
      this.toasts.update((list) => list.filter((toast) => toast.id !== id));
      this.showQueued();
    }, EXIT_MS);
  }

  pause(id: number): void {
    const timer = this.timers.get(id);
    if (timer?.handle === undefined) return;

    clearTimeout(timer.handle);
    timer.handle = undefined;
    timer.remaining -= Date.now() - timer.startedAt;
  }

  resume(id: number): void {
    const timer = this.timers.get(id);
    if (!timer || timer.handle !== undefined) return;

    timer.startedAt = Date.now();
    timer.handle = setTimeout(() => this.dismiss(id), timer.remaining);
  }

  private show(tone: ToastTone, title: string, description?: string, options: ToastOptions = {}): number {
    const toast: Toast = { id: this.nextId++, tone, title, description, ...options };

    if (toast.actions?.length && this.countWithActions() >= MAX_TOASTS) {
      this.queue.push(toast);
    } else {
      this.present(toast);
    }

    return toast.id;
  }

  private present(toast: Toast): void {
    this.toasts.update((list) => this.makeRoom([...list, toast]));
    this.announce(toast);

    if (toast.tone !== 'loading' && !toast.actions?.length) {
      this.startTimer(toast.id, DURATION_MS[toast.tone]);
    }
  }

  private showQueued(): void {
    if (this.queue.length && this.countWithActions() < MAX_TOASTS) {
      this.present(this.queue.shift()!);
    }
  }

  private countWithActions(): number {
    return this.toasts().filter((toast) => toast.actions?.length).length;
  }

  private announce({ tone, title, description, actions }: Toast): void {
    const buttons = actions?.length ? `Opciones: ${actions.map((action) => action.label).join(', ')}.` : '';
    const text = [title, description, buttons].filter(Boolean).join('. ').replace(/\.{2,} |\. /g, '. ');
    this.announcement.set({ key: this.nextKey++, urgent: tone === 'error', text });
  }

  private startTimer(id: number, duration: number): void {
    this.clearTimer(id);
    this.timers.set(id, { remaining: duration, startedAt: Date.now() });
    this.resume(id);
  }

  private clearTimer(id: number): void {
    clearTimeout(this.timers.get(id)?.handle);
    this.timers.delete(id);
  }

  private makeRoom(list: Toast[]): Toast[] {
    const expendable = list.slice(0, -1).filter((toast) => !toast.actions?.length && toast.tone !== 'loading');
    const evicted = new Set(expendable.slice(0, Math.max(0, list.length - MAX_TOASTS)).map((toast) => toast.id));
    evicted.forEach((id) => this.clearTimer(id));

    return list.filter((toast) => !evicted.has(toast.id));
  }
}

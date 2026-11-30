import { ChangeDetectionStrategy, Component, computed, inject, output, signal } from '@angular/core';
import { DAYS } from '../data/days';
import { TICKETS } from '../data/tickets';
import { PHOTOS } from '../data/photos.generated';
import { Step, StepKind } from '../data/types';
import { photosUrl, routeUrl, searchUrl } from '../core/maps';
import { TripState } from '../core/trip-state';
import { AudioPlayer } from '../core/audio-player';
import { Vault } from '../core/vault';

const ICONS: Record<StepKind, string> = {
  visit: '🏛️',
  food: '🍝',
  move: '🚶',
  xmas: '🎄',
  free: '☕',
  sleep: '🌙',
};

@Component({
  selector: 'app-plan',
  templateUrl: './plan.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Plan {
  protected readonly state = inject(TripState);
  protected readonly audio = inject(AudioPlayer);
  protected readonly vault = inject(Vault);
  readonly goTickets = output<void>();

  protected readonly days = DAYS;
  protected readonly dayId = signal(this.state.defaultDayId());
  protected readonly day = computed(() => DAYS.find((d) => d.id === this.dayId())!);
  protected readonly steps = computed<Step[]>(() => this.day().steps);
  protected readonly stepKey = (i: number) => `${this.dayId()}#${i}`;

  protected readonly routeLink = computed(() => {
    const d = this.day();
    return d.route ? routeUrl(d.route, d.travelMode) : null;
  });

  /** Pasos girados (mostrando la foto). */
  protected readonly flipped = signal<ReadonlySet<string>>(new Set());

  protected photo(s: Step) {
    return s.place ? PHOTOS[s.place] : undefined;
  }

  protected isFlipped(i: number): boolean {
    return this.flipped().has(this.stepKey(i));
  }

  protected flip(i: number): void {
    const key = this.stepKey(i);
    this.flipped.update((set) => {
      const next = new Set(set);
      if (!next.delete(key)) next.add(key);
      return next;
    });
  }

  /** Tocar la tarjeta la gira, salvo si se toca un botón o enlace. */
  protected onCardClick(ev: MouseEvent, s: Step, i: number): void {
    if (!this.photo(s) || (ev.target as HTMLElement).closest('a, button')) return;
    this.flip(i);
  }

  protected icon(kind: StepKind): string {
    return ICONS[kind];
  }

  protected googlePhotos(place: string): string {
    return photosUrl(place);
  }

  protected maps(place: string): string {
    return searchUrl(place);
  }

  protected ticketName(id: string): string {
    return TICKETS.find((t) => t.id === id)?.name ?? id;
  }

  protected isBought(id: string): boolean {
    return this.state.bought().includes(id) || id === 'freetour' || this.vault.item(id)?.status === 'ok';
  }

  protected isDone(i: number): boolean {
    return this.state.done().includes(this.stepKey(i));
  }

  protected dateLabel(iso: string): string {
    return new Date(iso + 'T12:00:00').toLocaleDateString('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
  }
}

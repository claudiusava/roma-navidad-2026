import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';
import { Vault } from '../core/vault';

/** Página de una entrada, descifrada en el propio móvil. */
@Component({
  selector: 'app-vault-image',
  template: `
    @if (src(); as s) {
      <a [href]="s" target="_blank" rel="noopener" class="ticket-page">
        <img [src]="s" [alt]="alt()" />
      </a>
    } @else if (failed()) {
      <p class="warn-box">No se ha podido cargar esta página. Abrid la app una vez con conexión.</p>
    } @else {
      <div class="ticket-page loading">Cargando entrada…</div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VaultImage {
  readonly page = input.required<string>();
  readonly alt = input('Entrada');
  protected readonly src = signal<string | null>(null);
  protected readonly failed = signal(false);
  private readonly vault = inject(Vault);

  constructor() {
    effect(() => {
      const page = this.page();
      this.src.set(null);
      this.failed.set(false);
      this.vault
        .image(page)
        .then((u) => this.src.set(u))
        .catch(() => this.failed.set(true));
    });
  }
}

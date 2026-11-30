import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Vault } from '../core/vault';
import { VaultImage } from './vault-image';

@Component({
  selector: 'app-reservation-sheet',
  imports: [VaultImage],
  templateUrl: './reservation-sheet.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReservationSheet {
  protected readonly vault = inject(Vault);
  protected readonly copied = signal(false);

  protected close(): void {
    this.vault.open.set(null);
    this.copied.set(false);
  }

  protected async copy(code: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(code);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      /* sin portapapeles: el código se ve igualmente */
    }
  }
}

import { computed, Injectable, signal } from '@angular/core';

export interface VaultLink {
  label: string;
  url: string;
}

export interface VaultItem {
  status: 'ok' | 'pending';
  title: string;
  when: string;
  code?: string;
  warn?: string;
  lines: string[];
  /** Páginas de las entradas en imagen (vault/<página>.bin). */
  pages?: string[];
  links?: VaultLink[];
}

interface VaultData {
  updated: string;
  items: Record<string, VaultItem>;
}

const KEY_STORAGE = 'roma26:vaultKey';

function readKey(): string | null {
  try {
    return localStorage.getItem(KEY_STORAGE);
  } catch {
    return null;
  }
}

function fromB64url(s: string): Uint8Array<ArrayBuffer> {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4);
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** Saca la clave de un enlace «…#k=CLAVE» o de la clave sola. */
export function extractKey(text: string): string | null {
  const m = text.trim().match(/(?:#|^)k=([A-Za-z0-9_-]{40,})|^([A-Za-z0-9_-]{43})$/);
  return m ? (m[1] ?? m[2]) : null;
}

/**
 * Reservas personales cifradas (public/vault, generadas con tools/make-vault.mjs).
 * La clave nunca está en el repositorio: llega con el enlace …/#k=CLAVE y se guarda solo en este móvil.
 */
@Injectable({ providedIn: 'root' })
export class Vault {
  readonly hasKey = signal(!!readKey());
  readonly items = signal<Record<string, VaultItem>>({});
  readonly error = signal('');
  readonly open = signal<string | null>(null);

  readonly current = computed(() => {
    const id = this.open();
    return id ? (this.items()[id] ?? null) : null;
  });

  constructor() {
    if (typeof location !== 'undefined') {
      const k = extractKey(location.hash.slice(1));
      if (k) {
        this.saveKey(k);
        history.replaceState(null, '', location.pathname + location.search);
      }
    }
    if (this.hasKey()) void this.load();
  }

  has(id?: string): boolean {
    return !!id && id in this.items();
  }

  item(id?: string): VaultItem | null {
    return id ? (this.items()[id] ?? null) : null;
  }

  /** Guarda una clave pegada a mano (enlace completo o solo la clave). */
  unlock(text: string): boolean {
    const k = extractKey(text);
    if (!k) {
      this.error.set('Eso no parece el enlace de las reservas.');
      return false;
    }
    this.saveKey(k);
    void this.load();
    return true;
  }

  forget(): void {
    try {
      localStorage.removeItem(KEY_STORAGE);
    } catch {
      /* nada */
    }
    this.hasKey.set(false);
    this.items.set({});
  }

  private readonly urls = new Map<string, Promise<string>>();

  /** Devuelve una URL local (blob) con la imagen descifrada de una página de entrada. */
  image(page: string): Promise<string> {
    let p = this.urls.get(page);
    if (!p) {
      p = this.decrypt(`vault/${page}.bin`).then((b) => URL.createObjectURL(new Blob([b], { type: 'image/jpeg' })));
      p.catch(() => this.urls.delete(page));
      this.urls.set(page, p);
    }
    return p;
  }

  private saveKey(k: string): void {
    try {
      localStorage.setItem(KEY_STORAGE, k);
    } catch {
      /* modo privado: solo durante esta visita */
    }
    this.sessionKey = k;
    this.hasKey.set(true);
    this.error.set('');
  }

  private sessionKey: string | null = null;

  private async load(): Promise<void> {
    try {
      const bytes = await this.decrypt('vault/index.bin');
      const data = JSON.parse(new TextDecoder().decode(bytes)) as VaultData;
      this.items.set(data.items);
      this.error.set('');
      // Deja las entradas guardadas para usarlas sin conexión.
      for (const page of Object.values(data.items).flatMap((i) => i.pages ?? [])) {
        void fetch(`vault/${page}.bin`).catch(() => undefined);
      }
    } catch {
      this.error.set('No se han podido abrir las reservas. ¿El enlace estaba completo?');
    }
  }

  private async decrypt(path: string): Promise<ArrayBuffer> {
    const k = this.sessionKey ?? readKey();
    if (!k) throw new Error('sin clave');
    const key = await crypto.subtle.importKey('raw', fromB64url(k), 'AES-GCM', false, ['decrypt']);
    const res = await fetch(path);
    if (!res.ok) throw new Error(String(res.status));
    const buf = new Uint8Array(await res.arrayBuffer());
    return crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, key, buf.slice(12));
  }
}

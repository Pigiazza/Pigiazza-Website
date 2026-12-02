import { describe, expect, it } from 'vitest';
import en from '@/messages/en';
import it_ from '@/messages/it';
import es from '@/messages/es';
import fr from '@/messages/fr';
import de from '@/messages/de';
import { resolveLang } from '@/lib/i18n';

function shape(value: unknown, prefix = ''): string[] {
  if (Array.isArray(value)) return [`${prefix}[${value.length}]`];
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => shape(v, prefix ? `${prefix}.${k}` : k));
  }
  return [prefix];
}

describe('messages', () => {
  it.each([
    ['it', it_],
    ['es', es],
    ['fr', fr],
    ['de', de],
  ])('%s has the same keys and array lengths as EN', (_, m) => {
    expect(shape(m)).toEqual(shape(en));
  });
});

describe('resolveLang', () => {
  it('prefers a valid stored value', () => {
    expect(resolveLang('it', 'en-US')).toBe('it');
  });
  it('detects Italian from the browser', () => {
    expect(resolveLang(null, 'it-IT')).toBe('it');
  });
  it('detects Spanish, French and German from the browser', () => {
    expect(resolveLang(null, 'es-MX')).toBe('es');
    expect(resolveLang(null, 'fr-FR')).toBe('fr');
    expect(resolveLang(null, 'de')).toBe('de');
  });
  it('defaults to English', () => {
    expect(resolveLang(null, 'pt-BR')).toBe('en');
    expect(resolveLang('xx', 'ja')).toBe('en');
  });
});

import { describe, expect, it } from 'vitest';
import { nextPhoto, filterUnits, primaryFill, defaultTheme, photos, amenities } from '../lib/property-demo';
describe('regras do protótipo', () => {
 it('mantém 34 posições navegáveis e volta à primeira após a última', () => { expect(photos).toHaveLength(34); expect(nextPhoto(33, 1)).toBe(0); expect(nextPhoto(0, -1)).toBe(33); });
 it('mostra seis unidades e filtra pelo tipo de negócio', () => { expect(filterUnits('todos')).toHaveLength(6); expect(filterUnits('venda')).toHaveLength(5); expect(filterUnits('locacao').map(unit => unit.id)).toEqual(['CJ502']); });
 it('usa cor sólida quando gradiente está desativado', () => { expect(primaryFill(defaultTheme)).toBe('#35B8B0'); });
 it('aplica as cores, posições e ângulo configurados no gradiente', () => { expect(primaryFill({ ...defaultTheme, gradient: true, angle: 90, stops: [{ color: '#35B8B0', position: 10 }, { color: '#2B7C84', position: 80 }] })).toBe('linear-gradient(90deg, #35B8B0 10%, #2B7C84 80%)'); });
 it('inclui 15 características complementares', () => { expect(amenities).toHaveLength(15); });
});

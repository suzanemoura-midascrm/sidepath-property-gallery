import exterior from '@/assets/chateau-exterior.asset.json';
import living from '@/assets/chateau-living.asset.json';
import pool from '@/assets/chateau-pool.asset.json';
export const photos = Array.from({ length: 34 }, (_, index) => ({ url: [exterior.url, living.url, pool.url][index % 3] ?? exterior.url, caption: ['Fachada — arquitetura que atravessa o tempo', 'Living — elegância em cada detalhe', 'Piscina — seu refúgio particular'][index % 3] ?? 'Chateau Jardin' }));
export const amenities = ['Piscina aquecida', 'Academia', 'Churrasqueira', 'Salão de festas', 'Espaço gourmet', 'Playground', 'Portaria 24 horas', 'Jardim privativo', 'Quadra de tênis', 'Brinquedoteca', 'Sauna', 'Bicicletário', 'Pet place', 'Coworking', 'Elevador privativo'];
export const units = [
 { id: 'CJ101', title: 'Apartamento Jardim', price: 'R$ 3.250.000', beds: 3, suites: 3, baths: 4, parking: 3, area: 185, image: living.url, business: 'venda', badge: 'LANÇAMENTO' },
 { id: 'CJ202', title: 'Apartamento Lumière', price: 'R$ 4.180.000', beds: 4, suites: 3, baths: 5, parking: 4, area: 242, image: exterior.url, business: 'venda', badge: 'LANÇAMENTO' },
 { id: 'CJ303', title: 'Residência Belle Époque', price: 'Sob consulta', beds: 4, suites: 4, baths: 6, parking: 4, area: 286, image: pool.url, business: 'venda', badge: 'EXCLUSIVO' },
 { id: 'CJ401', title: 'Cobertura Maison', price: 'R$ 8.900.000', beds: 5, suites: 5, baths: 7, parking: 6, area: 420, image: exterior.url, business: 'venda', badge: 'COBERTURA' },
 { id: 'CJ502', title: 'Apartamento Le Jardin', price: 'R$ 18.500 / mês', beds: 3, suites: 2, baths: 4, parking: 3, area: 185, image: living.url, business: 'locacao', badge: 'PRONTO PARA MORAR' },
 { id: 'CJ603', title: 'Garden Saint-Germain', price: 'R$ 5.600.000', beds: 4, suites: 4, baths: 5, parking: 4, area: 310, image: pool.url, business: 'venda', badge: 'GARDEN' },
];
export function filterUnits(business: string) { return units.filter(unit => business === 'todos' || unit.business === business); }
export function nextPhoto(index: number, direction: number) { return (index + direction + photos.length) % photos.length; }
export type ThemeSettings = { mode: 'dark' | 'light'; primary: string; background: string; foreground: string; gradient: boolean; angle: number; stops: { color: string; position: number }[] };
export const defaultTheme: ThemeSettings = { mode: 'dark', primary: '#35B8B0', background: '#102C45', foreground: '#F3F5F5', gradient: false, angle: 135, stops: [{ color: '#35B8B0', position: 0 }, { color: '#2B7C84', position: 100 }] };
export function primaryFill(theme: ThemeSettings) { return theme.gradient ? `linear-gradient(${theme.angle}deg, ${theme.stops.map(stop => `${stop.color} ${stop.position}%`).join(', ')})` : theme.primary; }
export const themeStorage = {
 read(): ThemeSettings { try { const raw = localStorage.getItem('midas-template-theme'); if (raw) { const value = JSON.parse(raw); if (typeof value.primary === 'string' && Array.isArray(value.stops) && value.stops.length >= 2 && value.stops.length <= 5) return { ...defaultTheme, ...value }; } } catch {} return defaultTheme; },
 write(value: ThemeSettings) { try { localStorage.setItem('midas-template-theme', JSON.stringify(value)); } catch {} },
};

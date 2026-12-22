// Aspeto das pessoas do 3D: as listas e a receita, à parte do motor 3D (three.js), que só se carrega quando se abre o 3D
export const KINDS = [['', 'Manequim (rápido)'], ['f', 'Mulher'], ['m', 'Homem']];
export const HAIRS = [
  ['long01', 'Comprido'], ['culturalibre_hair_01', 'Comprido liso'], ['ponytail01', 'Rabo-de-cavalo'], ['rehmanpolanski_hair_bun_brown', 'Carrapito'],
  ['braid01', 'Trança'], ['elvs_double_mh_braid', 'Duas tranças'], ['bob01', 'Bob'], ['toigo_blunt_bob_with_bangs', 'Bob com franja'], ['short03', 'Curto (pixie)'],
  ['short02', 'Curto'], ['culturalibre_hair_05', 'Curto despenteado'], ['culturalibre_hair_02', 'Curto puxado para trás'], ['afro01', 'Afro'], ['none', 'Sem cabelo'],
];
export const HAIR_COLORS = [['#2a1d15', 'Castanho escuro'], ['#5b3a22', 'Castanho'], ['#0f0c0b', 'Preto'], ['#9c7446', 'Loiro escuro'], ['#d6b47a', 'Loiro'], ['#8a3a1c', 'Ruivo'], ['#8f8b86', 'Grisalho'], ['#e6e1d8', 'Branco']];
export const SKINS = [['clara', 'Clara'], ['media', 'Média'], ['morena', 'Morena'], ['escura', 'Escura'], ['asiatica', 'Asiática']];
export const OUTFITS = [['casual', 'Casual'], ['elegante', 'Elegante'], ['desporto', 'Desporto'], ['vestido', 'Vestido (mulher)'], ['pecas', 'À peça']];
// roupa à peça (peças da ara3d), barba, óculos e corpo
export const TOPS = [['oversized_tee', 'T-shirt larga'], ['tank_top', 'Top de alças'], ['camp_shirt', 'Camisa de manga curta'], ['uniform_shirt_long', 'Camisa de manga comprida'], ['silk_blouse', 'Blusa'], ['suit_shirt_tie', 'Camisa e gravata'], ['chef_jacket', 'Jaleca de cozinha'], ['scrub_top', 'Bata médica']];
export const BOTTOMS = [['baggy_jeans', 'Calças de ganga largas'], ['trousers', 'Calças'], ['suit_trousers', 'Calças de fato'], ['cargo_pants', 'Calças cargo'], ['cargo_shorts', 'Calções'], ['pencil_skirt_midi', 'Saia pelo joelho'], ['pencil_skirt_maxi', 'Saia comprida']];
export const JACKETS = [['', 'Sem casaco'], ['suit_jacket', 'Blazer'], ['overcoat', 'Sobretudo'], ['racing_jacket', 'Blusão']];
export const BEARDS = [['', 'Sem barba'], ['stubble', 'Por fazer'], ['mustache', 'Bigode'], ['goatee', 'Pera'], ['short_beard', 'Curta'], ['full_beard', 'Cheia'], ['long_beard', 'Comprida']];
export const GLASSES = [['', 'Sem óculos'], ['redondos', 'Redondos'], ['finos', 'Retangulares finos'], ['massa', 'De massa'], ['sol', 'De sol']];
export const PIECE_COL = ['#f2f0ea', '#2f4058', '#26262b']; // em cima, em baixo, casaco
const EXTRA = ['bd', 'bc', 'gl', 'gc', 'wt', 'top', 'tc', 'bot', 'oc', 'jk', 'jc'];
export const lookKey = (L) => (L?.k ? [L.k, L.age || 30, L.skin || 'clara', L.hair || '', L.hc || '', L.out || 'casual', Array.isArray(L.fp) ? `${L.fp.join(',')}@${L.fs ?? 1}` : '', L.scan || ''].join('|').replace(/\|$/, '') + EXTRA.filter((q) => L[q]).map((q) => `;${q}=${L[q]}`).join('') : '');
export const defaultLook = (k) => ({ k, age: 30, skin: 'clara', hair: k === 'f' ? 'long01' : 'short02', hc: '#2a1d15', out: 'casual' });


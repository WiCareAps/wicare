// Simplified geography for the "Hvor vi arbejder" map (AreasMap.tsx).
// Hand-picked, approximate [lat, lon] points along the real coastline (harbours, beaches and
// headlands checked against published coordinates, e.g. Kronborg 56.039/12.622, Hornbæk Havn
// 56.094/12.457, Dragør Havn 55.594/12.677, Kongelundsfort 55.562/12.566, Køge Bugt Strandpark
// 55.607/12.395, Furesø 55.80/12.42, Esrum Sø 56.004/12.381). Illustrative, not survey-accurate:
// the paths are smoothed when drawn. Points far outside the service area only close the shapes.

export type LatLon = readonly [number, number];

// Zealand's east coast, south -> north, then west along the north coast (land lies to the left).
export const ZEALAND_COAST: LatLon[] = [
  [55.38, 12.19], [55.455, 12.205], // Køge
  [55.53, 12.235], // Solrød Strand
  [55.575, 12.305], // Greve Strand
  [55.598, 12.37], // Ishøj Strand
  [55.607, 12.42], // Brøndby Strand
  [55.598, 12.455], [55.603, 12.474], // Avedøre Holme
  [55.618, 12.482], [55.628, 12.49], // Hvidovre
  [55.636, 12.508], // Kalveboderne
  [55.643, 12.53], [55.648, 12.546], // Sydhavn, Sluseholmen
  [55.66, 12.557], [55.668, 12.567], // Teglholmen, Kalvebod Brygge
  [55.676, 12.58], [55.681, 12.592], // Slotsholmen, Nyhavn
  [55.69, 12.599], [55.698, 12.603], // Kastellet, Langelinie
  [55.704, 12.616], [55.712, 12.626], [55.719, 12.612], // Nordhavn
  [55.722, 12.592], [55.727, 12.589], // Svanemøllehavnen, Tuborg Havn
  [55.734, 12.587], // Hellerup Havn
  [55.745, 12.596], // Charlottenlund Fort
  [55.759, 12.6], // Skovshoved Havn
  [55.776, 12.598], // Bellevue
  [55.789, 12.604], // Taarbæk
  [55.806, 12.59], // Strandmøllen
  [55.823, 12.58], // Skodsborg
  [55.852, 12.575], // Vedbæk Havn
  [55.871, 12.561],
  [55.885, 12.55], // Rungsted Havn
  [55.906, 12.538], // Kokkedal
  [55.931, 12.528], // Nivå Havn
  [55.953, 12.537], // Sletten
  [55.966, 12.546], // Humlebæk (Louisiana)
  [55.982, 12.559],
  [55.996, 12.581], // Espergærde Havn
  [56.007, 12.599], // Snekkersten
  [56.027, 12.613], // Helsingør
  [56.039, 12.623], // Kronborg
  [56.047, 12.603], // Marienlyst
  [56.061, 12.578],
  [56.073, 12.553], // Hellebæk
  [56.079, 12.523], // Ålsgårde
  [56.088, 12.489],
  [56.095, 12.458], // Hornbæk Havn
  [56.1, 12.415],
  [56.104, 12.375], // Dronningmølle
  [56.124, 12.31], // Gilleleje
  [56.13, 12.2], [56.13, 11.95],
];
// Far-away points that close the Zealand land polygon (west of the coast).
export const ZEALAND_CLOSE: LatLon[] = [[56.6, 11.5], [55.1, 11.5]];

// Amager (with Christianshavn, Kastrup and Dragør), clockwise from Christianshavn.
export const AMAGER: LatLon[] = [
  [55.676, 12.584], [55.684, 12.596], [55.692, 12.604], // Christianshavn, Holmen
  [55.697, 12.616], [55.694, 12.629], [55.686, 12.634], // Refshaleøen, Lynetten, Prøvestenen
  [55.672, 12.643], [55.655, 12.652], // Amager Strandpark
  [55.638, 12.656], // Kastrup Havn
  [55.624, 12.666], [55.609, 12.68], // Københavns Lufthavn
  [55.594, 12.679], [55.583, 12.668], // Dragør Havn, Dragør Sydstrand
  [55.574, 12.643], // Søvang
  [55.566, 12.605], [55.561, 12.566], // Kongelunden, Kongelundsfort
  [55.567, 12.54], [55.585, 12.515], [55.607, 12.505], [55.624, 12.51], // Vestamager, Kalvebod Fælled
  [55.633, 12.522], [55.643, 12.548], [55.655, 12.56], // Ørestad
  [55.664, 12.571], [55.671, 12.578], // Islands Brygge
];

export const SALTHOLM: LatLon[] = [
  [55.664, 12.752], [55.66, 12.79], [55.64, 12.805], [55.615, 12.79], [55.602, 12.77], [55.615, 12.75], [55.64, 12.742],
];

export const VEN: LatLon[] = [
  [55.922, 12.675], [55.918, 12.705], [55.905, 12.722], [55.89, 12.71], [55.893, 12.684], [55.907, 12.668],
];

// Skåne's west coast, south -> north (Sweden lies to the right), then closed far to the east.
export const SWEDEN_COAST: LatLon[] = [
  [55.35, 12.86], [55.52, 12.89], // Klagshamn
  [55.585, 12.925], // Limhamn
  [55.6, 12.97], [55.615, 12.99], // Malmö
  [55.673, 13.065], // Lomma
  [55.72, 13.015], // Bjärred
  [55.757, 12.902], // Barsebäck
  [55.87, 12.825], // Landskrona
  [55.93, 12.79], // Glumslöv
  [55.965, 12.77], // Rydebäck
  [56.003, 12.738], // Råå
  [56.045, 12.69], // Helsingborg
  [56.07, 12.68], // Pålsjö
  [56.118, 12.612], // Domsten
  [56.143, 12.575], // Viken
  [56.198, 12.548], // Höganäs
  [56.28, 12.5],
];
export const SWEDEN_CLOSE: LatLon[] = [[56.6, 12.5], [56.6, 14], [55.3, 14]];

// Lakes.
export const FURESOE: LatLon[] = [
  [55.806, 12.356], [55.812, 12.372], [55.817, 12.395], [55.819, 12.42], [55.816, 12.44], [55.81, 12.455],
  [55.803, 12.452], [55.795, 12.452], [55.787, 12.448], [55.787, 12.43], [55.791, 12.41], [55.79, 12.39],
  [55.793, 12.372], [55.799, 12.36],
];
export const ESRUM_SOE: LatLon[] = [
  [56.035, 12.375], [56.025, 12.39], [56.005, 12.4], [55.985, 12.393], [55.973, 12.384], [55.976, 12.366],
  [55.99, 12.36], [56.01, 12.355], [56.03, 12.36],
];

// Copenhagen city centre (Rådhuspladsen) — anchors the "København" label.
export const CPH_CENTRE: LatLon = [55.676, 12.569];

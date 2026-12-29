export const SERVER_COLORS = {
  atlanta: "#ffdc61",
  boston: "#45cd5b",
  chicago: "#77bde9",
  dallas: "#ef3c3c",
  denver: "#3c9eff",
  detroit: "#e25c40",
  deutsch_2: "#e58139",
  houston: "#f1b129",
  las_vegas: "#f3c213",
  los_angeles: "#62b754",
  mcl: "#ce2225",
  memphis: "#00bfa6",
  miami: "#ff077e",
  new_york: "#629f8e",
  orlando: "#ffddb1",
  phoenix: "#e2725b",
  portland: "#42b326",
  san_diego: "#4098ff",
  san_francisco: "#e58139",
  seattle: "#009dbf",
  washington: "#9747ff",
  berlin: "#ee1b2e",
  são_paulo: "#259245",
  tokyo: "#bb002d",
  warsaw: "#ee0922",
  arbatsky: "#0079d2",
  kutuzovsky: "#03c1f3",
  tverskoy: "#48b85e"
};

export function serverColor(slug) {
  return SERVER_COLORS[slug];
}

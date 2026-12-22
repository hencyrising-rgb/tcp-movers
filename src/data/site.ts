export const services = [
  ['Home Moving Services','home-moving'], ['Office Relocation','office-relocation'],
  ['Commercial Moves','commercial-moves'], ['International Relocation','international-relocation'],
  ['Storage Services','storage'], ['Packing Services & Supplies','packing'],
  ['Local Small Transport','local-transport'], ['Global Vehicle Transport','vehicle-transport'],
  ['Handyman and specialist','handyman'],
].map(([title, slug]) => ({ title, href: `/services/${slug}`, image: `/images/services/${slug}.jpg` }));

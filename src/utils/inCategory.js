// « also » : seconde catégorie facultative (un portrait qui sert aussi d'exemple de contenu)
export const inCategory = (photo, category) => photo.category === category || photo.also === category

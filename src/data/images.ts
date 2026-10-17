/** Local food photography for every recipe. Falls back to a warm gradient card when missing. */

const RECIPE_PHOTOS: Record<string, string> = {
  ugali:
    'https://images.pexels.com/photos/37100094/pexels-photo-37100094.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'nyama-choma':
    'https://images.pexels.com/photos/36169141/pexels-photo-36169141.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  pilau:
    'https://images.pexels.com/photos/2092916/pexels-photo-2092916.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'mchuzi-wa-uku':
    'https://images.pexels.com/photos/35156497/pexels-photo-35156497.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'wali-wa-nazi':
    'https://images.pexels.com/photos/36825575/pexels-photo-36825575.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  mandazi:
    'https://images.pexels.com/photos/35986101/pexels-photo-35986101.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  chapati:
    'https://images.pexels.com/photos/5589943/pexels-photo-5589943.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'samaki-wa-kupaka':
    'https://images.pexels.com/photos/8352785/pexels-photo-8352785.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  mchicha:
    'https://images.pexels.com/photos/13513758/pexels-photo-13513758.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'biryani-ya-zanzibar':
    'https://images.pexels.com/photos/37404181/pexels-photo-37404181.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  kashata:
    'https://images.pexels.com/photos/8794219/pexels-photo-8794219.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'chai-ya-tangawizi':
    'https://images.pexels.com/photos/29650995/pexels-photo-29650995.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
}

export function recipeImage(id: string): string {
  return RECIPE_PHOTOS[id] ?? `/images/${id}.jpg`
}

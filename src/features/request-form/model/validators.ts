// export function validateTitle(t) {
//   if (!t || t.trim().length === 0) return 'Title is required'
//   if (t.trim().length < 3) return 'Title must be at least 3 characters'
//   return undefined
// }

// export function validateDescription(d) {
//   if (!d || d.trim().length === 0) return 'Description is required'
//   if (d.trim().length < 5) return 'Description must be at least 5 characters'
//   return undefined
// }

export function validateTitle(t: string): string | undefined {
  if (!t || t.trim().length === 0) return 'Title is required'
  if (t.trim().length < 3) return 'Title must be at least 3 characters'
  return undefined
}

export function validateDescription(d: string): string | undefined {
  if (!d || d.trim().length === 0) return 'Description is required'
  if (d.trim().length < 5) return 'Description must be at least 5 characters'
  return undefined
}

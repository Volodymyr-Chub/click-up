export function getAvatarInitials(name) {
  return name
    ? name.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join('')
    : '';
}

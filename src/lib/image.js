// lib/imageUrl.js

export function getImageUrl(path) {
  if (!path) {
    return '/avatars/default-1.png';
  }

  // Already a full URL
  if (path.startsWith('http') || path.startsWith('//')) {
    return path;
  }

  // Backend uploads folder
  if (path.startsWith('/uploads/')) {
    const base = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080';
    return base + path;
  }

  // Default avatars or anything else in /public
  return path;
}
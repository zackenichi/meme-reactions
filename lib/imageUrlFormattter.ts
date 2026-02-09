export default function imageUrlFormattter(imagePath: string) {
  return `https://firebasestorage.googleapis.com/v0/b/${
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
  }.firebasestorage.app/o/${encodeURIComponent(imagePath)}?alt=media`;
}

export async function uploadToS3(file: File) {
  return { key: `local-${Date.now()}-${file.name}` };
}

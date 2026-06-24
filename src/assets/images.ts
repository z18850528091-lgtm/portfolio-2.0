const imageModules = import.meta.glob('./images/*', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

function getImageUrl(filename: string): string {
  return imageModules[`./images/${filename}`] ?? '';
}

export const portraitImage = getImageUrl('1.jpg');
export const beyondDesignPhoto = getImageUrl('beyond_design_photo_1781855394408.jpg');
export const projectTiejiaImage = getImageUrl('regenerated_image_1782160904646.png');
export const projectLightAiImage = getImageUrl('regenerated_image_1782161880063.png');
export const projectLudashiImage = getImageUrl('regenerated_image_1782162660580.png');
export const projectTencentImage = getImageUrl('regenerated_image_1782234432789.png');

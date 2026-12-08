import imagemin from 'imagemin';
import imageminWebp from 'imagemin-webp';
import fs from 'fs/promises';
import path from 'path';

// WebP dönüşümü ve sıkıştırma
await imagemin(
  ['src/images/**/*.{jpg,jpeg,png,jfif}'],
  {
    destination: 'dist/assets/images',
    plugins: [
      imageminWebp({ quality: 100 })
    ]
  }
);

// SVG kopyalama aynen alıyorum,
await fs.cp('src/images', 'dist/assets/images', {
  recursive: true,
  filter: (src) => {
    return (
      path.extname(src) === '.svg' ||
      !path.extname(src)             
    );
  }
});

/* bu kod silme için dev aşamasında silinmesin 
await Promise.all(
  files.map(file => fs.unlink(file.sourcePath))
);
*/
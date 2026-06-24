Put project detail PNGs into numbered subfolders, then name each file using the project `id`.

Folder structure:
- 01/
- 02/
- 03/
- 04/

File naming examples:
- 01/tiejia-mobile.png
- 02/light-ai-canvas.png
- 03/ludashi-suite.png
- 04/tencent-tanyuan.png

The detail modal now automatically loads images from `src/assets/project-images/{order}/{id}.png`, where order is the project position in `src/data.ts`.
If the folder image is missing, it falls back to the image path defined in `src/data.ts`.
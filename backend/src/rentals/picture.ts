import { BadRequestException } from '@nestjs/common';
import { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';
import { randomUUID } from 'crypto';
import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';

// Types d'images acceptés et extension du fichier enregistré
const EXTENSIONS: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
};

export const pictureOptions: MulterOptions = {
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (request, file, callback) => {
    if (!EXTENSIONS[file.mimetype]) {
      callback(
        new BadRequestException('Le fichier doit être une image'),
        false,
      );
      return;
    }
    callback(null, true);
  },
};

// Enregistre l'image dans le dossier uploads et renvoie son adresse
export async function savePicture(file: Express.Multer.File) {
  const fileName = randomUUID() + EXTENSIONS[file.mimetype];
  await mkdir('uploads', { recursive: true });
  await writeFile(join('uploads', fileName), file.buffer);

  const appUrl = process.env.APP_URL ?? 'http://localhost:3001';
  return `${appUrl}/uploads/${fileName}`;
}

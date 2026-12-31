import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';

// Sert à dire qu'une route est accessible sans token
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

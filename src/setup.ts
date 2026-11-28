import { INestApplication, ValidationPipe } from '@nestjs/common';

// Shared by main.ts and the e2e tests, so tests run the app exactly as it runs for real
export function configureApp(app: INestApplication) {
  // Validate every request body and query against its DTO class
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Properties that aren't defined in the DTO, such as booked, won't be automatically stripped.
      forbidNonWhitelisted: true, // Unknown properties won't cause a 400 error. With whitelist: true, they will be removed instead of rejected.
      transform: true, // Request data won't be automatically transformed into DTO instances or converted to the expected types.
    }),
  );
  // Allow the Vue dev server to call this API from the browser (lecture: CORS)
  app.enableCors({ origin: process.env.WEB_ORIGIN ?? 'http://localhost:5173' });
}

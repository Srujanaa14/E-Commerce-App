import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { BadRequestException, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS to allow requests from the Next.js frontend
  app.enableCors();

  app.useGlobalPipes(
    new ValidationPipe({
      // Stops validating a given property after the first error is encountered
      stopAtFirstError: true,

      // Intercepts the array of errors and throws only the first one
      exceptionFactory: (errors) => {
        const firstError = errors[0];
        const constraints = firstError.constraints;

        if (constraints) {
          const firstKey = Object.keys(constraints)[0];
          return new BadRequestException(constraints[firstKey]);
        }

        return new BadRequestException('Validation failed');
      },
    }),
  );
  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();

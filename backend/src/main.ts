import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as fs from 'fs';
import * as path from 'path';
import { stringify } from 'yaml';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Prefixo global de rotas
  app.setGlobalPrefix('api');

  // 2. Validação e sanitização estrita de dados
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // 3. Configuração de CORS para o frontend
  const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:5174',
    'http://127.0.0.1:5173',
    'http://127.0.0.1:5174',
  ];

  app.enableCors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(null, true); // Permite durante ambiente de desenvolvimento
      }
    },
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // 4. Configuração do Swagger OpenAPI
  const config = new DocumentBuilder()
    .setTitle('Seminário Web 2026 - API Back-End')
    .setDescription(
      'Documentação técnica dos endpoints RESTful do sistema (Usuários, Perfis, Funcionalidades e Autenticação JWT). ' +
        'Inclui paginação de resultados, filtros, convenção de banco de dados tbl_XXX_nome e segurança.',
    )
    .setVersion('1.0.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        description: 'Insira o token JWT gerado pelo endpoint /api/auth/login',
        in: 'header',
      },
      'JWT-auth',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  // 5. Exportação dos arquivos Swagger para entrega no HD (openapi.json e openapi.yaml)
  try {
    const docsDir = path.resolve(__dirname, '..', 'docs', 'swagger');
    if (!fs.existsSync(docsDir)) {
      fs.mkdirSync(docsDir, { recursive: true });
    }

    const jsonPath = path.join(docsDir, 'openapi.json');
    const yamlPath = path.join(docsDir, 'openapi.yaml');

    fs.writeFileSync(jsonPath, JSON.stringify(document, null, 2), 'utf-8');
    fs.writeFileSync(yamlPath, stringify(document), 'utf-8');
    console.log(`[Swagger] Documentos gerados com sucesso em: ${docsDir}`);
  } catch (err) {
    console.warn('[Swagger] Falha ao exportar arquivos de documentação:', err);
  }

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`[Back-End] Aplicação rodando em: http://localhost:${port}/api`);
  console.log(`[Swagger] Documentação interativa em: http://localhost:${port}/api/docs`);
}

bootstrap();

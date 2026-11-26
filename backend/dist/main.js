"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const fs = require("fs");
const path = require("path");
const yaml_1 = require("yaml");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: {
            enableImplicitConversion: true,
        },
    }));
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
            }
            else {
                callback(null, true);
            }
        },
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
        credentials: true,
    });
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Seminário Web 2026 - API Back-End')
        .setDescription('Documentação técnica dos endpoints RESTful do sistema (Usuários, Perfis, Funcionalidades e Autenticação JWT). ' +
        'Inclui paginação de resultados, filtros, convenção de banco de dados tbl_XXX_nome e segurança.')
        .setVersion('1.0.0')
        .addBearerAuth({
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        description: 'Insira o token JWT gerado pelo endpoint /api/auth/login',
        in: 'header',
    }, 'JWT-auth')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    try {
        const docsDir = path.resolve(__dirname, '..', 'docs', 'swagger');
        if (!fs.existsSync(docsDir)) {
            fs.mkdirSync(docsDir, { recursive: true });
        }
        const jsonPath = path.join(docsDir, 'openapi.json');
        const yamlPath = path.join(docsDir, 'openapi.yaml');
        fs.writeFileSync(jsonPath, JSON.stringify(document, null, 2), 'utf-8');
        fs.writeFileSync(yamlPath, (0, yaml_1.stringify)(document), 'utf-8');
        console.log(`[Swagger] Documentos gerados com sucesso em: ${docsDir}`);
    }
    catch (err) {
        console.warn('[Swagger] Falha ao exportar arquivos de documentação:', err);
    }
    const port = process.env.PORT || 3000;
    await app.listen(port);
    console.log(`[Back-End] Aplicação rodando em: http://localhost:${port}/api`);
    console.log(`[Swagger] Documentação interativa em: http://localhost:${port}/api/docs`);
}
bootstrap();
//# sourceMappingURL=main.js.map
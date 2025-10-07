import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as bodyParser from 'body-parser';
import { ValidationPipe } from '@nestjs/common';
// import { AdminGuard } from 'src/common/guards/admin.guard';
// import { JwtService } from '@nestjs/jwt';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // 如果要globally把所有API只是指定给admin就那么写
  // const jwtService = app.get(JwtService);
  // app.useGlobalGuards(new AdminGuard(jwtService));

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // 只允许 DTO 中定义的字段
      forbidNonWhitelisted: true, // 如果请求体里有多余字段 -> 报错
      transform: true, // 自动转换类型（比如 string -> number / Date）
    }),
  );

  app.use(bodyParser.json({ limit: '10mb' }));
  app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));

  app.enableCors({
    origin: [
      'http://localhost:5173', // 本地开发 React
      'http://localhost:5174',
      'https://nova-panel.netlify.app', // 线上部署的前端
    ],
    credentials: true,
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

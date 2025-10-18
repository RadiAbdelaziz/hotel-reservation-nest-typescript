import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfig } from './config/database.config';
import { UsersModule } from './modules/users/users.module';
import { AppController } from './app.controller';

@Module({
  imports: [
    TypeOrmModule.forRoot(typeOrmConfig), // ← هنا نستعمل ملف الإعداد
    UsersModule,
  ],
    controllers: [AppController],
  providers: [],
})
export class AppModule {}

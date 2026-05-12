import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { CompaniesModule } from './companies/companies.module';
import { ProfessionalsModule } from './professionals/professionals.module';
import { ServicesModule } from './services/services.module';

@Module({
  imports: [PrismaModule, CompaniesModule, ProfessionalsModule, ServicesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

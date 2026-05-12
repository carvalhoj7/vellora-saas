import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProfessionalDto } from './dto/create-professional.dto';
import { UpdateProfessionalDto } from './dto/update-professional.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProfessionalsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createProfessionalDto: CreateProfessionalDto) {
    return this.prisma.professional.create({
      data: {
        companyId: createProfessionalDto.companyId,
        name: createProfessionalDto.name,
        isActive: createProfessionalDto.isActive ?? true,
      },
    });
  }

  findAll() {
    return this.prisma.professional.findMany();
  }

  async findOne(id: string) {
    const professional = await this.prisma.professional.findUnique({ where: { id } });
    if (!professional) {
      throw new NotFoundException(`Professional with id ${id} not found`);
    }
    return professional;
  }

  async update(id: string, updateProfessionalDto: UpdateProfessionalDto) {
    await this.findOne(id);
    return this.prisma.professional.update({
      where: { id },
      data: updateProfessionalDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.professional.delete({ where: { id } });
  }
}

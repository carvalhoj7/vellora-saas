import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class ServicesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createServiceDto: CreateServiceDto): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        companyId: string;
        duration: number;
        timeBefore: number;
        timeAfter: number;
        price: import("@prisma/client-runtime-utils").Decimal;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        companyId: string;
        duration: number;
        timeBefore: number;
        timeAfter: number;
        price: import("@prisma/client-runtime-utils").Decimal;
    }[]>;
    findOne(id: string): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        companyId: string;
        duration: number;
        timeBefore: number;
        timeAfter: number;
        price: import("@prisma/client-runtime-utils").Decimal;
    }>;
    update(id: string, updateServiceDto: UpdateServiceDto): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        companyId: string;
        duration: number;
        timeBefore: number;
        timeAfter: number;
        price: import("@prisma/client-runtime-utils").Decimal;
    }>;
    remove(id: string): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        companyId: string;
        duration: number;
        timeBefore: number;
        timeAfter: number;
        price: import("@prisma/client-runtime-utils").Decimal;
    }>;
}

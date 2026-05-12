import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
export declare class ServicesController {
    private readonly servicesService;
    constructor(servicesService: ServicesService);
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

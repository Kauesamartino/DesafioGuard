import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateContactDto, UpdateContactDto } from './dto';
import { PrismaService } from 'src/shared/services/prisma.service';

const select = {
    name: true,
    phone: true,
    email: true,
    image: true
}

@Injectable()
export class ContactService {

    constructor(private prisma: PrismaService) { }

    async findAll(userId: number, query: any): Promise<any> {
        const where: any = { userId };

        if (query.name) {
            where.name = {
                startsWith: query.name,
                mode: 'insensitive',
            };
        }

        let contacts = await this.prisma.contact.findMany({
            where,
            orderBy: { name: 'asc' },
            select,
        })
        return { contacts };
    }

    async create(userId: number, dto: CreateContactDto): Promise<any> {
        const { name, phone, email, image } = dto;

        const contactNotUnique = await this.prisma.contact.findFirst({
            where: {
                userId,
                OR: [
                    { phone },
                    { email }
                ]
            }
        });

        if (contactNotUnique) {
            const errors = { email: 'Contato já existe com este email ou telefone' };
            throw new HttpException({ message: 'Dados inválidos', errors }, HttpStatus.BAD_REQUEST);
        }

        const data = {
            name,
            phone,
            email,
            image,
            userId
        }

        const contact = await this.prisma.contact.create({ data, select });
        return { contact };
    }

    async update(userId: number, contactEmail: string, dto: UpdateContactDto): Promise<any> {
        const where = { email: contactEmail, userId };
        const contact = await this.prisma.contact.update({ where, data: dto, select });

        return { contact };
    }

    async delete(userId: number, contactEmail: string): Promise<any> {
        return await this.prisma.contact.delete({
            where: { email: contactEmail, userId }
        });
    }

    async findById(userId: number, contactId: number): Promise<any> {
        let contact = await this.prisma.contact.findFirst({
            where: {
                id: contactId,
                userId: userId
            },
            select
        })
        return { contact };
    }
}

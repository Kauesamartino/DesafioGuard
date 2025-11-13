import { Controller, Get, Query, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ContactRO } from './contact.interface';
import { User } from 'src/user/user.decorator';
import { CreateContactDto, UpdateContactDto } from './dto'
import { ContactService } from './contact.service';

@ApiBearerAuth()
@ApiTags('contacts')
@Controller('contacts')
export class ContactController {

    constructor (private readonly contactService: ContactService) {}

    @ApiOperation({ summary: 'Get all contacts' })
    @ApiResponse({ status: 200, description: 'Retorna todos os contatos.'})
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    @Get()
    async findAll(@User('id') userId: number, @Query() query): Promise<ContactRO> {
        return await this.contactService.findAll(userId, query);
    }

    @ApiOperation({ summary: 'Create a contact' })
    @ApiResponse({ status: 201, description: 'Cria um novo contato.'})
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    @ApiBody({ type: CreateContactDto })
    @Post()
    async create(@User('id') userId: number, @Body('contact') contactData: CreateContactDto) {
        return await this.contactService.create(userId, contactData);
    }

    @ApiOperation({ summary: 'Update a contact' })
    @ApiResponse({ status: 200, description: 'Atualiza um contato existente.'})
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    @Put(':id')
    async update(@User('id') userId: number, @Param() params, @Body('contact') contactData: UpdateContactDto) {
        return await this.contactService.update(userId, params.id, contactData);
    }

    @ApiOperation({ summary: 'Delete a contact' })
    @ApiResponse({ status: 200, description: 'Deleta um contato existente.'})
    @ApiResponse({ status: 403, description: 'Forbidden.' })
    @ApiBody({ type: CreateContactDto })
    @Delete(':id')
    async delete(@User('id') userId: number, @Param() params) {
        return await this.contactService.delete(userId, params.id);
    }

    @Get(':id')
    async findById(@User('id') userId: number, @Param('id') id: number) {
        return await this.contactService.findById(userId, id);
    }
}
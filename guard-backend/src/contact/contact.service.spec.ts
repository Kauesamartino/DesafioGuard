import { Test, TestingModule } from '@nestjs/testing';
import { ContactService } from './contact.service';
import { PrismaService } from '../shared/services/prisma.service';
import { CreateContactDto, UpdateContactDto } from './dto';
import { HttpException, HttpStatus } from '@nestjs/common';

describe('ContactService', () => {
  let service: ContactService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    contact: {
      findMany: jest.fn(),
      findFirst: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };

  const mockUserId = 1;
  const mockContactId = 1;
  const mockContactEmail = 'contact@example.com';

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ContactService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<ContactService>(ContactService);
    prismaService = module.get<PrismaService>(PrismaService);

    // Reset all mocks
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    const mockContacts = [
      {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '11999999999',
        image: 'http://example.com/john.jpg',
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '11888888888',
        image: null,
      },
    ];

    it('should return all contacts for user without filter', async () => {
      mockPrismaService.contact.findMany.mockResolvedValue(mockContacts);

      const result = await service.findAll(mockUserId, {});

      expect(prismaService.contact.findMany).toHaveBeenCalledWith({
        where: { userId: mockUserId },
        orderBy: { name: 'asc' },
        select: {
          name: true,
          phone: true,
          email: true,
          image: true,
        },
      });
      expect(result).toEqual({ contacts: mockContacts });
    });

    it('should filter contacts by name', async () => {
      const filteredContacts = [mockContacts[0]];
      mockPrismaService.contact.findMany.mockResolvedValue(filteredContacts);

      const result = await service.findAll(mockUserId, { name: 'John' });

      expect(prismaService.contact.findMany).toHaveBeenCalledWith({
        where: {
          userId: mockUserId,
          name: {
            startsWith: 'John',
            mode: 'insensitive',
          },
        },
        orderBy: { name: 'asc' },
        select: {
          name: true,
          phone: true,
          email: true,
          image: true,
        },
      });
      expect(result).toEqual({ contacts: filteredContacts });
    });

    it('should handle empty results', async () => {
      mockPrismaService.contact.findMany.mockResolvedValue([]);

      const result = await service.findAll(mockUserId, {});

      expect(result).toEqual({ contacts: [] });
    });

    it('should handle database errors', async () => {
      mockPrismaService.contact.findMany.mockRejectedValue(
        new Error('Database error'),
      );

      await expect(service.findAll(mockUserId, {})).rejects.toThrow(
        'Database error',
      );
    });

    it('should filter with case insensitive search', async () => {
      mockPrismaService.contact.findMany.mockResolvedValue([mockContacts[0]]);

      await service.findAll(mockUserId, { name: 'john' });

      expect(prismaService.contact.findMany).toHaveBeenCalledWith({
        where: {
          userId: mockUserId,
          name: {
            startsWith: 'john',
            mode: 'insensitive',
          },
        },
        orderBy: { name: 'asc' },
        select: {
          name: true,
          phone: true,
          email: true,
          image: true,
        },
      });
    });
  });

  describe('create', () => {
    const createContactDto: CreateContactDto = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '11999999999',
      image: 'http://example.com/john.jpg',
    };

    const mockCreatedContact = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '11999999999',
      image: 'http://example.com/john.jpg',
    };

    it('should create a contact successfully', async () => {
      mockPrismaService.contact.findFirst.mockResolvedValue(null);
      mockPrismaService.contact.create.mockResolvedValue(mockCreatedContact);

      const result = await service.create(mockUserId, createContactDto);

      expect(prismaService.contact.findFirst).toHaveBeenCalledWith({
        where: {
          userId: mockUserId,
          OR: [
            { phone: createContactDto.phone },
            { email: createContactDto.email },
          ],
        },
      });
      expect(prismaService.contact.create).toHaveBeenCalledWith({
        data: {
          name: createContactDto.name,
          phone: createContactDto.phone,
          email: createContactDto.email,
          image: createContactDto.image,
          userId: mockUserId,
        },
        select: {
          name: true,
          phone: true,
          email: true,
          image: true,
        },
      });
      expect(result).toEqual({ contact: mockCreatedContact });
    });

    it('should throw error if contact with same email or phone exists', async () => {
      mockPrismaService.contact.findFirst.mockResolvedValue({
        email: createContactDto.email,
      });

      await expect(
        service.create(mockUserId, createContactDto),
      ).rejects.toThrow(
        new HttpException(
          {
            message: 'Dados inválidos',
            errors: { email: 'Contato já existe com este email ou telefone' },
          },
          HttpStatus.BAD_REQUEST,
        ),
      );

      expect(prismaService.contact.create).not.toHaveBeenCalled();
    });

    it('should create contact without optional image', async () => {
      const contactWithoutImage = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '11999999999',
      };

      const mockCreatedContactWithoutImage = {
        ...contactWithoutImage,
        image: null,
      };

      mockPrismaService.contact.findFirst.mockResolvedValue(null);
      mockPrismaService.contact.create.mockResolvedValue(
        mockCreatedContactWithoutImage,
      );

      const result = await service.create(mockUserId, contactWithoutImage);

      expect(prismaService.contact.create).toHaveBeenCalledWith({
        data: {
          ...contactWithoutImage,
          image: undefined,
          userId: mockUserId,
        },
        select: {
          name: true,
          phone: true,
          email: true,
          image: true,
        },
      });
      expect(result).toEqual({ contact: mockCreatedContactWithoutImage });
    });

    it('should handle database errors during creation', async () => {
      mockPrismaService.contact.findFirst.mockResolvedValue(null);
      mockPrismaService.contact.create.mockRejectedValue(
        new Error('Database error'),
      );

      await expect(
        service.create(mockUserId, createContactDto),
      ).rejects.toThrow('Database error');
    });
  });

  describe('update', () => {
    const updateContactDto: UpdateContactDto = {
      name: 'John Updated',
      email: 'john@example.com',
      phone: '11777777777',
      image: 'http://example.com/john-updated.jpg',
    };

    const mockUpdatedContact = {
      name: 'John Updated',
      email: 'john@example.com',
      phone: '11777777777',
      image: 'http://example.com/john-updated.jpg',
    };

    it('should update a contact successfully', async () => {
      mockPrismaService.contact.update.mockResolvedValue(mockUpdatedContact);

      const result = await service.update(
        mockUserId,
        mockContactEmail,
        updateContactDto,
      );

      expect(prismaService.contact.update).toHaveBeenCalledWith({
        where: {
          email: mockContactEmail,
          userId: mockUserId,
        },
        data: updateContactDto,
        select: {
          name: true,
          phone: true,
          email: true,
          image: true,
        },
      });
      expect(result).toEqual({ contact: mockUpdatedContact });
    });

    it('should handle updating non-existent contact', async () => {
      mockPrismaService.contact.update.mockRejectedValue(
        new Error('Record to update not found'),
      );

      await expect(
        service.update(mockUserId, 'nonexistent@example.com', updateContactDto),
      ).rejects.toThrow('Record to update not found');
    });

    it('should ensure user isolation in update', async () => {
      mockPrismaService.contact.update.mockResolvedValue(mockUpdatedContact);

      await service.update(mockUserId, mockContactEmail, updateContactDto);

      const whereClause = mockPrismaService.contact.update.mock.calls[0][0].where;
      expect(whereClause.userId).toBe(mockUserId);
      expect(whereClause.email).toBe(mockContactEmail);
    });
  });

  describe('delete', () => {
    it('should delete a contact successfully', async () => {
      const mockDeleteResult = { id: mockContactId };
      mockPrismaService.contact.delete.mockResolvedValue(mockDeleteResult);

      const result = await service.delete(mockUserId, mockContactEmail);

      expect(prismaService.contact.delete).toHaveBeenCalledWith({
        where: {
          email: mockContactEmail,
          userId: mockUserId,
        },
      });
      expect(result).toEqual(mockDeleteResult);
    });

    it('should handle deleting non-existent contact', async () => {
      mockPrismaService.contact.delete.mockRejectedValue(
        new Error('Record to delete does not exist'),
      );

      await expect(
        service.delete(mockUserId, 'nonexistent@example.com'),
      ).rejects.toThrow('Record to delete does not exist');
    });

    it('should ensure user isolation in delete', async () => {
      mockPrismaService.contact.delete.mockResolvedValue({ id: mockContactId });

      await service.delete(mockUserId, mockContactEmail);

      const whereClause = mockPrismaService.contact.delete.mock.calls[0][0].where;
      expect(whereClause.userId).toBe(mockUserId);
      expect(whereClause.email).toBe(mockContactEmail);
    });
  });

  describe('findById', () => {
    const mockContact = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '11999999999',
      image: 'http://example.com/john.jpg',
    };

    it('should find a contact by ID successfully', async () => {
      mockPrismaService.contact.findFirst.mockResolvedValue(mockContact);

      const result = await service.findById(mockUserId, mockContactId);

      expect(prismaService.contact.findFirst).toHaveBeenCalledWith({
        where: {
          id: mockContactId,
          userId: mockUserId,
        },
        select: {
          name: true,
          phone: true,
          email: true,
          image: true,
        },
      });
      expect(result).toEqual({ contact: mockContact });
    });

    it('should return null for non-existent contact', async () => {
      mockPrismaService.contact.findFirst.mockResolvedValue(null);

      const result = await service.findById(mockUserId, 999);

      expect(result).toEqual({ contact: null });
    });

    it('should ensure user isolation', async () => {
      mockPrismaService.contact.findFirst.mockResolvedValue(mockContact);

      await service.findById(mockUserId, mockContactId);

      const whereClause = mockPrismaService.contact.findFirst.mock.calls[0][0].where;
      expect(whereClause.userId).toBe(mockUserId);
      expect(whereClause.id).toBe(mockContactId);
    });

    it('should handle database errors', async () => {
      mockPrismaService.contact.findFirst.mockRejectedValue(
        new Error('Database error'),
      );

      await expect(
        service.findById(mockUserId, mockContactId),
      ).rejects.toThrow('Database error');
    });
  });

  describe('user isolation and security', () => {
    it('should always include userId in queries', async () => {
      const operations = [
        () => service.findAll(mockUserId, {}),
        () => service.create(mockUserId, {
          name: 'Test',
          email: 'test@example.com',
          phone: '11999999999',
        }),
        () => service.update(mockUserId, mockContactEmail, {
          name: 'Updated',
          email: mockContactEmail,
          phone: '11999999999',
        }),
        () => service.delete(mockUserId, mockContactEmail),
        () => service.findById(mockUserId, mockContactId),
      ];

      // Mock all operations to succeed
      mockPrismaService.contact.findMany.mockResolvedValue([]);
      mockPrismaService.contact.findFirst.mockResolvedValue(null);
      mockPrismaService.contact.create.mockResolvedValue({});
      mockPrismaService.contact.update.mockResolvedValue({});
      mockPrismaService.contact.delete.mockResolvedValue({});

      // Execute all operations
      for (const operation of operations) {
        try {
          await operation();
        } catch (error) {
          // Some operations might fail due to mocking, but we're testing the calls
        }
      }

      // Verify all calls include userId
      const allCalls = [
        ...mockPrismaService.contact.findMany.mock.calls,
        ...mockPrismaService.contact.findFirst.mock.calls,
        ...mockPrismaService.contact.create.mock.calls,
        ...mockPrismaService.contact.update.mock.calls,
        ...mockPrismaService.contact.delete.mock.calls,
      ];

      allCalls.forEach(call => {
        const params = call[0];
        if (params.where) {
          expect(params.where.userId).toBe(mockUserId);
        } else if (params.data) {
          expect(params.data.userId).toBe(mockUserId);
        }
      });
    });
  });

  describe('edge cases and error handling', () => {
    it('should handle concurrent contact creation attempts', async () => {
      const contactDto = {
        name: 'Test Contact',
        email: 'test@example.com',
        phone: '11999999999',
      };

      // First check passes, but between check and create another contact is created
      mockPrismaService.contact.findFirst.mockResolvedValue(null);
      mockPrismaService.contact.create.mockRejectedValue(
        new Error('Unique constraint violation'),
      );

      await expect(service.create(mockUserId, contactDto)).rejects.toThrow(
        'Unique constraint violation',
      );
    });

    it('should handle malformed query parameters', async () => {
      mockPrismaService.contact.findMany.mockResolvedValue([]);

      // Should not crash with undefined or null query params
      await service.findAll(mockUserId, { name: undefined });
      await service.findAll(mockUserId, { name: null });
      await service.findAll(mockUserId, { name: '' });

      expect(mockPrismaService.contact.findMany).toHaveBeenCalledTimes(3);
    });
  });
});
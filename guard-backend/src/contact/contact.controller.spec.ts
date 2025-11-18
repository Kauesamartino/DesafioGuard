import { Test, TestingModule } from '@nestjs/testing';
import { ContactController } from './contact.controller';
import { ContactService } from './contact.service';
import { CreateContactDto, UpdateContactDto } from './dto';
import { HttpException, HttpStatus } from '@nestjs/common';

describe('ContactController', () => {
  let controller: ContactController;
  let service: ContactService;

  const mockContactService = {
    findAll: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findById: jest.fn(),
  };

  const mockUserId = 1;
  const mockContactId = 1;
  const mockContactEmail = 'contact@example.com';

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ContactController],
      providers: [
        {
          provide: ContactService,
          useValue: mockContactService,
        },
      ],
    }).compile();

    controller = module.get<ContactController>(ContactController);
    service = module.get<ContactService>(ContactService);

    // Reset mocks before each test
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    const mockQuery = { name: 'John' };
    const expectedResult = {
      contacts: [
        {
          name: 'John Doe',
          email: 'john@example.com',
          phone: '11999999999',
          image: 'http://example.com/john.jpg',
        },
      ],
    };

    it('should return all contacts for user', async () => {
      mockContactService.findAll.mockResolvedValue(expectedResult);

      const result = await controller.findAll(mockUserId, mockQuery);

      expect(service.findAll).toHaveBeenCalledWith(mockUserId, mockQuery);
      expect(service.findAll).toHaveBeenCalledTimes(1);
      expect(result).toEqual(expectedResult);
    });

    it('should return empty array when no contacts found', async () => {
      const emptyResult = { contacts: [] };
      mockContactService.findAll.mockResolvedValue(emptyResult);

      const result = await controller.findAll(mockUserId, {});

      expect(result).toEqual(emptyResult);
    });

    it('should handle search query parameters', async () => {
      mockContactService.findAll.mockResolvedValue(expectedResult);

      await controller.findAll(mockUserId, { name: 'John', email: 'john@' });

      expect(service.findAll).toHaveBeenCalledWith(
        mockUserId,
        { name: 'John', email: 'john@' },
      );
    });

    it('should handle service errors', async () => {
      const error = new Error('Database connection failed');
      mockContactService.findAll.mockRejectedValue(error);

      await expect(controller.findAll(mockUserId, {})).rejects.toThrow(error);
    });
  });

  describe('create', () => {
    const createContactDto: CreateContactDto = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '11999999999',
      image: 'http://example.com/john.jpg',
    };

    const expectedResult = {
      contact: {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '11999999999',
        image: 'http://example.com/john.jpg',
      },
    };

    it('should create a contact successfully', async () => {
      mockContactService.create.mockResolvedValue(expectedResult);

      const result = await controller.create(mockUserId, createContactDto);

      expect(service.create).toHaveBeenCalledWith(mockUserId, createContactDto);
      expect(service.create).toHaveBeenCalledTimes(1);
      expect(result).toEqual(expectedResult);
    });

    it('should handle duplicate contact creation', async () => {
      const error = new HttpException(
        {
          message: 'Dados inválidos',
          errors: { email: 'Contato já existe com este email ou telefone' },
        },
        HttpStatus.BAD_REQUEST,
      );

      mockContactService.create.mockRejectedValue(error);

      await expect(
        controller.create(mockUserId, createContactDto),
      ).rejects.toThrow(error);
      expect(service.create).toHaveBeenCalledWith(mockUserId, createContactDto);
    });

    it('should create contact without optional image', async () => {
      const contactWithoutImage = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '11999999999',
      };

      const expectedResultWithoutImage = {
        contact: {
          ...contactWithoutImage,
          image: null,
        },
      };

      mockContactService.create.mockResolvedValue(expectedResultWithoutImage);

      const result = await controller.create(mockUserId, contactWithoutImage);

      expect(service.create).toHaveBeenCalledWith(
        mockUserId,
        contactWithoutImage,
      );
      expect(result).toEqual(expectedResultWithoutImage);
    });

    it('should validate contact data structure', async () => {
      mockContactService.create.mockResolvedValue(expectedResult);

      await controller.create(mockUserId, createContactDto);

      const callArgs = mockContactService.create.mock.calls[0];
      expect(callArgs[0]).toBe(mockUserId);
      expect(callArgs[1]).toHaveProperty('name');
      expect(callArgs[1]).toHaveProperty('email');
      expect(callArgs[1]).toHaveProperty('phone');
    });
  });

  describe('update', () => {
    const updateContactDto: UpdateContactDto = {
      name: 'John Updated',
      email: mockContactEmail,
      phone: '11888888888',
      image: 'http://example.com/john-updated.jpg',
    };

    const expectedResult = {
      contact: {
        name: 'John Updated',
        email: mockContactEmail,
        phone: '11888888888',
        image: 'http://example.com/john-updated.jpg',
      },
    };

    it('should update a contact successfully', async () => {
      mockContactService.update.mockResolvedValue(expectedResult);

      const result = await controller.update(
        mockUserId,
        { email: mockContactEmail },
        updateContactDto,
      );

      expect(service.update).toHaveBeenCalledWith(
        mockUserId,
        mockContactEmail,
        updateContactDto,
      );
      expect(service.update).toHaveBeenCalledTimes(1);
      expect(result).toEqual(expectedResult);
    });

    it('should handle updating non-existent contact', async () => {
      const error = new HttpException('Contact not found', HttpStatus.NOT_FOUND);
      mockContactService.update.mockRejectedValue(error);

      await expect(
        controller.update(
          mockUserId,
          { email: 'nonexistent@example.com' },
          updateContactDto,
        ),
      ).rejects.toThrow(error);
    });

    it('should handle partial updates', async () => {
      const partialUpdate: UpdateContactDto = {
        name: 'John Partial',
        email: mockContactEmail,
        phone: '11999999999'
      };
      const partialResult = {
        contact: {
          name: 'John Partial',
          email: mockContactEmail,
          phone: '11999999999',
          image: 'http://example.com/john.jpg',
        },
      };

      mockContactService.update.mockResolvedValue(partialResult);

      const result = await controller.update(
        mockUserId,
        { email: mockContactEmail },
        partialUpdate,
      );

      expect(service.update).toHaveBeenCalledWith(
        mockUserId,
        mockContactEmail,
        partialUpdate,
      );
      expect(result).toEqual(partialResult);
    });
  });

  describe('delete', () => {
    it('should delete a contact successfully', async () => {
      const expectedResult = { deleted: true };
      mockContactService.delete.mockResolvedValue(expectedResult);

      const result = await controller.delete(mockUserId, {
        email: mockContactEmail,
      });

      expect(service.delete).toHaveBeenCalledWith(
        mockUserId,
        mockContactEmail,
      );
      expect(service.delete).toHaveBeenCalledTimes(1);
      expect(result).toEqual(expectedResult);
    });

    it('should handle deleting non-existent contact', async () => {
      const error = new HttpException('Contact not found', HttpStatus.NOT_FOUND);
      mockContactService.delete.mockRejectedValue(error);

      await expect(
        controller.delete(mockUserId, { email: 'nonexistent@example.com' }),
      ).rejects.toThrow(error);
    });
  });

  describe('findById', () => {
    const expectedResult = {
      contact: {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '11999999999',
        image: 'http://example.com/john.jpg',
      },
    };

    it('should find a contact by ID successfully', async () => {
      mockContactService.findById.mockResolvedValue(expectedResult);

      const result = await controller.findById(mockUserId, mockContactId);

      expect(service.findById).toHaveBeenCalledWith(mockUserId, mockContactId);
      expect(service.findById).toHaveBeenCalledTimes(1);
      expect(result).toEqual(expectedResult);
    });

    it('should handle finding non-existent contact', async () => {
      const emptyResult = { contact: null };
      mockContactService.findById.mockResolvedValue(emptyResult);

      const result = await controller.findById(mockUserId, 999);

      expect(result).toEqual(emptyResult);
    });

    it('should ensure user isolation', async () => {
      mockContactService.findById.mockResolvedValue(expectedResult);

      await controller.findById(mockUserId, mockContactId);

      // Verify that userId is passed to service to ensure user isolation
      expect(service.findById).toHaveBeenCalledWith(
        mockUserId,
        mockContactId,
      );
    });
  });

  describe('authentication and authorization', () => {
    it('should receive user ID from authentication decorator', async () => {
      mockContactService.findAll.mockResolvedValue({ contacts: [] });

      await controller.findAll(mockUserId, {});

      // Verify that the user ID is properly received and used
      expect(service.findAll).toHaveBeenCalledWith(mockUserId, {});
    });

    it('should pass user ID to all service methods', async () => {
      const createDto = {
        name: 'Test',
        email: 'test@example.com',
        phone: '11999999999',
      };

      mockContactService.create.mockResolvedValue({ contact: createDto });
      mockContactService.findById.mockResolvedValue({ contact: createDto });
      mockContactService.update.mockResolvedValue({ contact: createDto });
      mockContactService.delete.mockResolvedValue({ deleted: true });

      // Test all methods receive userId
      await controller.create(mockUserId, createDto);
      await controller.findById(mockUserId, mockContactId);
      await controller.update(
        mockUserId,
        { email: mockContactEmail },
        { name: 'Updated', email: mockContactEmail, phone: '11999999999' },
      );
      await controller.delete(mockUserId, { email: mockContactEmail });

      // Verify userId is passed to all service calls
      expect(mockContactService.create.mock.calls[0][0]).toBe(mockUserId);
      expect(mockContactService.findById.mock.calls[0][0]).toBe(mockUserId);
      expect(mockContactService.update.mock.calls[0][0]).toBe(mockUserId);
      expect(mockContactService.delete.mock.calls[0][0]).toBe(mockUserId);
    });
  });

  describe('error handling', () => {
    it('should propagate service errors correctly', async () => {
      const serviceError = new Error('Service unavailable');
      mockContactService.findAll.mockRejectedValue(serviceError);

      await expect(controller.findAll(mockUserId, {})).rejects.toThrow(
        'Service unavailable',
      );
    });

    it('should handle HTTP exceptions properly', async () => {
      const httpError = new HttpException(
        'Bad Request',
        HttpStatus.BAD_REQUEST,
      );
      mockContactService.create.mockRejectedValue(httpError);

      await expect(
        controller.create(mockUserId, {
          name: 'Test',
          email: 'test@example.com',
          phone: '11999999999',
        }),
      ).rejects.toThrow(httpError);
    });
  });

  describe('parameter validation', () => {
    it('should handle email parameter correctly', async () => {
      mockContactService.update.mockResolvedValue({
        contact: { name: 'Updated' },
      });

      const updateData = { name: 'Updated Name', email: mockContactEmail, phone: '11999999999' };
      await controller.update(
        mockUserId,
        { email: mockContactEmail },
        updateData,
      );

      expect(service.update).toHaveBeenCalledWith(
        mockUserId,
        mockContactEmail,
        updateData,
      );
    });

    it('should handle ID parameter correctly', async () => {
      mockContactService.findById.mockResolvedValue({
        contact: { name: 'Test' },
      });

      await controller.findById(mockUserId, mockContactId);

      expect(service.findById).toHaveBeenCalledWith(mockUserId, mockContactId);
    });
  });
});

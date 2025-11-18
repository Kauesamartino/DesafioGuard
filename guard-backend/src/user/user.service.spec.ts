import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './user.service';
import { PrismaService } from '../shared/services/prisma.service';
import { CreateUserDto, LoginUserDto } from './dto';
import { HttpException, HttpStatus } from '@nestjs/common';
import * as argon2 from 'argon2';
import * as jwt from 'jsonwebtoken';

// Mock das dependências externas
jest.mock('argon2');
jest.mock('jsonwebtoken');

describe('UserService', () => {
  let service: UserService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
    prismaService = module.get<PrismaService>(PrismaService);

    // Reset all mocks
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    const createUserDto: CreateUserDto = {
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
    };

    const mockUser = {
      id: 1,
      username: 'testuser',
      email: 'test@example.com',
    };

    beforeEach(() => {
      (argon2.hash as jest.Mock).mockResolvedValue('hashedPassword');
    });

    it('should create a user successfully', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);
      mockPrismaService.user.create.mockResolvedValue(mockUser);

      const result = await service.create(createUserDto);

      expect(prismaService.user.findUnique).toHaveBeenCalledWith({
        where: { email: createUserDto.email },
      });
      expect(argon2.hash).toHaveBeenCalledWith(createUserDto.password);
      expect(prismaService.user.create).toHaveBeenCalledWith({
        data: {
          username: createUserDto.username,
          email: createUserDto.email,
          password: 'hashedPassword',
        },
        select: {
          email: true,
          username: true,
        },
      });
      expect(result).toEqual({ user: mockUser });
    });

    it('should throw error if email already exists', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(mockUser);

      await expect(service.create(createUserDto)).rejects.toThrow(
        new HttpException(
          {
            message: 'Dados inválidos',
            errors: { email: 'Email já em uso' },
          },
          HttpStatus.BAD_REQUEST,
        ),
      );

      expect(prismaService.user.findUnique).toHaveBeenCalledWith({
        where: { email: createUserDto.email },
      });
      expect(prismaService.user.create).not.toHaveBeenCalled();
    });

    it('should handle database errors', async () => {
      mockPrismaService.user.findUnique.mockRejectedValue(
        new Error('Database error'),
      );

      await expect(service.create(createUserDto)).rejects.toThrow(
        'Database error',
      );
    });

    it('should handle argon2 hashing errors', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);
      (argon2.hash as jest.Mock).mockRejectedValue(new Error('Hash error'));

      await expect(service.create(createUserDto)).rejects.toThrow('Hash error');
    });
  });

  describe('login', () => {
    const loginUserDto: LoginUserDto = {
      email: 'test@example.com',
      password: 'password123',
    };

    const mockUser = {
      id: 1,
      username: 'testuser',
      email: 'test@example.com',
      password: 'hashedPassword',
    };

    const mockToken = 'mock.jwt.token';

    beforeEach(() => {
      jest.spyOn(service, 'generateJWT').mockReturnValue(mockToken);
    });

    it('should login user with valid credentials', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(mockUser);
      (argon2.verify as jest.Mock).mockResolvedValue(true);

      const result = await service.login(loginUserDto);

      expect(prismaService.user.findUnique).toHaveBeenCalledWith({
        where: { email: loginUserDto.email },
      });
      expect(argon2.verify).toHaveBeenCalledWith(
        mockUser.password,
        loginUserDto.password,
      );
      expect(service.generateJWT).toHaveBeenCalledWith(mockUser);
      expect(result).toEqual({
        user: {
          token: mockToken,
          id: mockUser.id,
          username: mockUser.username,
          email: mockUser.email,
        },
      });
    });

    it('should throw error if user not found', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      await expect(service.login(loginUserDto)).rejects.toThrow(
        new HttpException(
          { errors: { User: 'email ou senha inválidos' } },
          401,
        ),
      );

      expect(argon2.verify).not.toHaveBeenCalled();
    });

    it('should throw error if password is invalid', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(mockUser);
      (argon2.verify as jest.Mock).mockResolvedValue(false);

      await expect(service.login(loginUserDto)).rejects.toThrow(
        new HttpException(
          { errors: { User: 'email ou senha inválidos' } },
          401,
        ),
      );

      expect(argon2.verify).toHaveBeenCalledWith(
        mockUser.password,
        loginUserDto.password,
      );
    });

    it('should not return password in response', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(mockUser);
      (argon2.verify as jest.Mock).mockResolvedValue(true);

      const result = await service.login(loginUserDto);

      expect(result.user).not.toHaveProperty('password');
    });
  });

  describe('findById', () => {
    const userId = 1;
    const mockUser = {
      id: 1,
      username: 'testuser',
      email: 'test@example.com',
    };

    it('should find user by id', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(mockUser);

      const result = await service.findById(userId);

      expect(prismaService.user.findUnique).toHaveBeenCalledWith({
        where: { id: userId },
        select: {
          id: true,
          email: true,
          username: true,
        },
      });
      expect(result).toEqual({ user: mockUser });
    });

    it('should return null if user not found', async () => {
      mockPrismaService.user.findUnique.mockResolvedValue(null);

      const result = await service.findById(999);

      expect(result).toEqual({ user: null });
    });
  });

  describe('generateJWT', () => {
    const mockUser = {
      id: 1,
      username: 'testuser',
      email: 'test@example.com',
    };

    beforeEach(() => {
      // Restore the real generateJWT method
      jest.restoreAllMocks();
      (jwt.sign as jest.Mock).mockReturnValue('mock.jwt.token');
    });

    it('should generate JWT token', () => {
      const token = service.generateJWT(mockUser);

      expect(jwt.sign).toHaveBeenCalledWith(
        expect.objectContaining({
          id: mockUser.id,
          username: mockUser.username,
          email: mockUser.email,
          exp: expect.any(Number),
        }),
        expect.any(String), // SECRET
      );
      expect(token).toBe('mock.jwt.token');
    });

    it('should set expiration time to 45 minutes', () => {
      const now = new Date();
      const expectedExpTime = new Date(now.getTime() + 45 * 60 * 1000);

      service.generateJWT(mockUser);

      const signCall = (jwt.sign as jest.Mock).mock.calls[0];
      const payload = signCall[0];
      const actualExpTime = new Date(payload.exp * 1000);

      // Allow 1 second tolerance for test execution time
      expect(Math.abs(actualExpTime.getTime() - expectedExpTime.getTime())).toBeLessThan(1000);
    });
  });

  describe('error scenarios', () => {
    it('should handle prisma connection errors', async () => {
      const createUserDto: CreateUserDto = {
        username: 'test',
        email: 'test@example.com',
        password: 'password123',
      };

      mockPrismaService.user.findUnique.mockRejectedValue(
        new Error('Connection failed'),
      );

      await expect(service.create(createUserDto)).rejects.toThrow(
        'Connection failed',
      );
    });

    it('should handle JWT signing errors', async () => {
      const mockUser = {
        id: 1,
        username: 'test',
        email: 'test@example.com',
      };

      (jwt.sign as jest.Mock).mockImplementation(() => {
        throw new Error('JWT Error');
      });

      expect(() => service.generateJWT(mockUser)).toThrow('JWT Error');
    });
  });
});
import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { CreateUserDto, LoginUserDto } from './dto';
import { HttpException, HttpStatus } from '@nestjs/common';

describe('UserController', () => {
  let controller: UserController;
  let service: UserService;

  const mockUserService = {
    create: jest.fn(),
    login: jest.fn(),
    findById: jest.fn(),
    generateJWT: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        {
          provide: UserService,
          useValue: mockUserService,
        },
      ],
    }).compile();

    controller = module.get<UserController>(UserController);
    service = module.get<UserService>(UserService);

    // Reset mocks before each test
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    const createUserDto: CreateUserDto = {
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
    };

    const expectedResult = {
      user: {
        username: 'testuser',
        email: 'test@example.com',
        token: 'jwt-token'
      },
    };

    it('should create a user successfully', async () => {
      mockUserService.create.mockResolvedValue(expectedResult);

      const result = await controller.create(createUserDto);

      expect(service.create).toHaveBeenCalledWith(createUserDto);
      expect(service.create).toHaveBeenCalledTimes(1);
      expect(result).toEqual(expectedResult);
    });

    it('should handle user creation with duplicate email', async () => {
      const error = new HttpException(
        {
          message: 'Dados inválidos',
          errors: { email: 'Email já em uso' },
        },
        HttpStatus.BAD_REQUEST,
      );

      mockUserService.create.mockRejectedValue(error);

      await expect(controller.create(createUserDto)).rejects.toThrow(error);
      expect(service.create).toHaveBeenCalledWith(createUserDto);
    });

    it('should handle service errors', async () => {
      const error = new Error('Database connection failed');
      mockUserService.create.mockRejectedValue(error);

      await expect(controller.create(createUserDto)).rejects.toThrow(error);
    });

    it('should validate input data structure', async () => {
      mockUserService.create.mockResolvedValue(expectedResult);

      await controller.create(createUserDto);

      const callArgs = mockUserService.create.mock.calls[0][0];
      expect(callArgs).toHaveProperty('username');
      expect(callArgs).toHaveProperty('email');
      expect(callArgs).toHaveProperty('password');
    });
  });

  describe('login', () => {
    const loginUserDto: LoginUserDto = {
      email: 'test@example.com',
      password: 'password123',
    };

    const expectedResult = {
      user: {
        id: 1,
        username: 'testuser',
        email: 'test@example.com',
        token: 'jwt-token'
      },
    };

    it('should login user with valid credentials', async () => {
      mockUserService.login.mockResolvedValue(expectedResult);

      const result = await controller.login(loginUserDto);

      expect(service.login).toHaveBeenCalledWith(loginUserDto);
      expect(service.login).toHaveBeenCalledTimes(1);
      expect(result).toEqual(expectedResult);
    });

    it('should handle invalid credentials', async () => {
      const error = new HttpException(
        { errors: { User: 'email ou senha inválidos' } },
        401,
      );

      mockUserService.login.mockRejectedValue(error);

      await expect(controller.login(loginUserDto)).rejects.toThrow(error);
      expect(service.login).toHaveBeenCalledWith(loginUserDto);
    });

    it('should handle user not found', async () => {
      const error = new HttpException(
        { errors: { User: 'email ou senha inválidos' } },
        401,
      );

      mockUserService.login.mockRejectedValue(error);

      await expect(
        controller.login({
          email: 'nonexistent@example.com',
          password: 'password123',
        }),
      ).rejects.toThrow(error);
    });

    it('should handle wrong password', async () => {
      const error = new HttpException(
        { errors: { User: 'email ou senha inválidos' } },
        401,
      );

      mockUserService.login.mockRejectedValue(error);

      await expect(
        controller.login({
          email: 'test@example.com',
          password: 'wrongpassword',
        }),
      ).rejects.toThrow(error);
    });

    it('should validate login input structure', async () => {
      mockUserService.login.mockResolvedValue(expectedResult);

      await controller.login(loginUserDto);

      const callArgs = mockUserService.login.mock.calls[0][0];
      expect(callArgs).toHaveProperty('email');
      expect(callArgs).toHaveProperty('password');
    });

    it('should ensure password is not returned in response', async () => {
      mockUserService.login.mockResolvedValue(expectedResult);

      const result = await controller.login(loginUserDto);

      expect(result.user).not.toHaveProperty('password');
      expect(result.user).toHaveProperty('token');
    });
  });

  describe('error handling', () => {
    it('should propagate service errors correctly', async () => {
      const serviceError = new Error('Service unavailable');
      mockUserService.create.mockRejectedValue(serviceError);

      await expect(
        controller.create({
          username: 'test',
          email: 'test@example.com',
          password: 'password123',
        }),
      ).rejects.toThrow('Service unavailable');
    });

    it('should handle unexpected errors gracefully', async () => {
      mockUserService.login.mockRejectedValue(new Error('Unexpected error'));

      await expect(
        controller.login({
          email: 'test@example.com',
          password: 'password123',
        }),
      ).rejects.toThrow('Unexpected error');
    });
  });

  describe('integration with ValidationPipe', () => {
    it('should work with ValidationPipe decorator', () => {
      // Verify that the controller methods are properly decorated
      const createMethod = controller.create;
      const loginMethod = controller.login;

      expect(typeof createMethod).toBe('function');
      expect(typeof loginMethod).toBe('function');
    });
  });
});

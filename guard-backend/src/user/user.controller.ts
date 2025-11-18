import { Body, Controller, Get, Param, Post, UsePipes } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CreateUserDto, LoginUserDto } from './dto';
import { UserService } from './user.service';
import { UserRO } from './user.interface';
import { ValidationPipe } from '../shared/pipes/validation.pipe';
import { User } from './user.decorator';

@ApiBearerAuth()
@ApiTags('users')
@Controller('users')
export class UserController {

    constructor (private readonly userService: UserService) {}

    @UsePipes(new ValidationPipe())
    @Post()
    async create(@Body() userData: CreateUserDto) {
        return this.userService.create(userData);
    }

    @UsePipes(new ValidationPipe())
    @Post('login')
    async login(@Body() loginUserDto: LoginUserDto): Promise<UserRO> {
        return await this.userService.login(loginUserDto);
    }

    @Get('')
    async findByEmail(@User('id') id: number): Promise<UserRO> {
        return await this.userService.findById(id);
    }
}

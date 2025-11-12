import { Body, Controller, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CreateUserDto, LoginUserDto } from './dto';
import { UserService } from './user.service';
import { UserRO } from './user.interface';

@ApiBearerAuth()
@ApiTags('users')
@Controller('users')
export class UserController {

    constructor (private readonly userService: UserService) {}

    @Post('users')
    async create(@Body('user') userData: CreateUserDto) {
        const user = await this.userService.create(userData);
    }

    @Post('users/login')
    async login(@Body('user') loginUserDto: LoginUserDto): Promise<UserRO> {
        return await this.userService.login(loginUserDto);
    }
}

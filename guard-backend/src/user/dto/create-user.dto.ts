import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateUserDto {

    @ApiProperty({ example: 'string'})
    @IsNotEmpty()
    readonly username: string;

    @ApiProperty({ example: 'user@example.com' })
    @IsEmail() @IsNotEmpty()
    readonly email: string;

    @ApiProperty({ example: 'strongPassword123' })
    @IsNotEmpty()
    readonly password: string;
}
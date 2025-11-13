import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';


export class LoginUserDto {
    @ApiProperty({ example: 'user@example.com' })
    @IsNotEmpty()
    readonly email: string;

    @ApiProperty({ example: 'strongPassword123' })
    @IsNotEmpty()
    readonly password: string;
}
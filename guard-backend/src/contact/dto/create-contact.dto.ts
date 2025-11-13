import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty } from "class-validator";

export class CreateContactDto {

    @ApiProperty({ example: 'string' })
    @IsNotEmpty()
    readonly name: string;

    @ApiProperty({ example: '11900000000' })
    @IsNotEmpty()
    readonly phone: string;

    @ApiProperty({ example: 'email@example.com' })
    @IsEmail() @IsNotEmpty()
    readonly email: string;

    @ApiProperty({ example: 'http://example.com/image.jpg' })
    readonly image?: string;

}
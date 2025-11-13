import { ApiProperty } from "@nestjs/swagger";

export class UpdateContactDto {

    @ApiProperty({ example: 'string' })
    readonly name: string;

    @ApiProperty({ example: '11900000000' })
    readonly phone: string;

    @ApiProperty({ example: 'email@example.com' })
    readonly email: string;

    @ApiProperty({ example: 'http://example.com/image.jpg' })
    readonly image?: string;
}
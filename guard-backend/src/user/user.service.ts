import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import * as argon2 from 'argon2';
const jwt = require('jsonwebtoken');
import { SECRET } from '../config';
import { PrismaService } from '../shared/services/prisma.service';
import { CreateUserDto, LoginUserDto } from './dto';

const select = {
  email: true,
  username: true
};

@Injectable()
export class UserService {

    constructor(
        private prisma: PrismaService
    ) { }

    async create(dto: CreateUserDto): Promise<any> {
        const { username, email, password } = dto;

        const userNotUnique = await this.prisma.user.findUnique({
            where: { email }
        });

        if (userNotUnique) {
            const errors = { email: 'Email já em uso' };
            throw new HttpException({message: 'Dados inválidos', errors}, HttpStatus.BAD_REQUEST);
        }

        const hashedPassword = await argon2.hash(password);

        const data = {
            username,
            email,
            password: hashedPassword
        }

        const user = await this.prisma.user.create({ data, select });

        return { user };
    }

    async login(payload: LoginUserDto): Promise<any> {
        const _user = await this.prisma.user.findUnique({
            where: { email: payload.email }
        });

        const errors = { User: 'email ou senha inválidos' };
        if (!_user) {
            throw new HttpException({ errors }, 401);
        }

        const authenticated = await argon2.verify(_user.password, payload.password);

        if (!authenticated) {
            throw new HttpException({ errors }, 401);
        }

        const token = await this.generateJWT(_user);
        const { password, ...user } = _user;
        return {
            user: { token, ...user }
        }
    }

    async findById(id: number): Promise<any> {
        const user = await this.prisma.user.findUnique({
            where: { id },
            select: {id: true, ...select}
        })
        return { user };
    }

    async findByEmail(email: string): Promise<any> {
        const user = await this.prisma.user.findUnique({
            where: { email },
            select: {id: true, ...select}
        })
        return { user };
    }

    public generateJWT(user) {
        let today = new Date();
        let exp = new Date(today);
        exp.setMinutes(today.getMinutes() + 45);

        return jwt.sign({
            id: user.id,
            username: user.username,
            email: user.email,
            exp: exp.getTime() / 1000,
        }, SECRET);
    };

}

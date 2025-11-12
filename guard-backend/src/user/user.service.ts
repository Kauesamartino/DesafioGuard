import { Injectable, HttpException } from '@nestjs/common';
import * as argon2 from 'argon2';
const jwt = require('jsonwebtoken');
import { SECRET } from '../config';
import { PrismaService } from '../shared/services/prisma.service';
import { LoginUserDto } from './dto';


@Injectable()
export class UserService {

    constructor(
        private prisma: PrismaService
    ) { }

    async login(payload: LoginUserDto): Promise<any> {
        const _user = await this.prisma.user.findOne({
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

    public generateJWT(user) {
        let today = new Date();
        let exp = new Date(today);
        exp.setMinutes(today.getMinutes() + 15);

        return jwt.sign({
            id: user.id,
            username: user.username,
            email: user.email,
            exp: exp.getTime() / 1000,
        }, SECRET);
    };

}

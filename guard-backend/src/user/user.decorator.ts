import { ExecutionContext, createParamDecorator } from '@nestjs/common';
import { SECRET } from '../config';
const jwt = require('jsonwebtoken');

export const User = createParamDecorator((data: any, ctx: ExecutionContext) => {
  const req = ctx.switchToHttp().getRequest();
  // se a rota for protegida, pega o user do request
  if (!!req.user) {
    return !!data ? req.user[data] : req.user;
  }

  // se a rota não for protegida, pega o token do header
  const token = req.headers.authorization ? (req.headers.authorization as string).split(' ') : null;
  if (token && token[1]) {
    const decoded: any = jwt.verify(token[1], SECRET);
    return !!data ? decoded[data] : decoded.user;
  }
});

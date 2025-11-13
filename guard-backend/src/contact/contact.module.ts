import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { PrismaService } from 'src/shared/services/prisma.service';
import { UserModule } from 'src/user/user.module';
import { ContactController } from './contact.controller';
import { AuthMiddleware } from 'src/user/auth.middleware';
import { ContactService } from './contact.service';

@Module({
    imports: [
        UserModule
    ],
    providers: [
        ContactService,
        PrismaService
    ],
    controllers: [
        ContactController
    ],
    exports: [ContactService]
})
export class ContactModule implements NestModule {
    public configure (consumer: MiddlewareConsumer) {
        consumer.apply(AuthMiddleware)
        .forRoutes(
            {path: 'contacts', method: RequestMethod.GET},
            {path: 'contacts', method: RequestMethod.POST},
            {path: 'contacts/:id', method: RequestMethod.PUT},
            {path: 'contacts/:id', method: RequestMethod.DELETE},
        )
    }
}

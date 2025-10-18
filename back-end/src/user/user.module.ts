import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { MySQLService } from 'src/database/database.service';
import { JwtModule } from '@nestjs/jwt';
import { MailerModule } from '@nestjs-modules/mailer';
import { MailService } from 'src/mail/mail.service';

@Module({
  imports :[JwtModule.register({
    secret:'abc123',
    signOptions: { expiresIn:'1h'}
  }),
    MailerModule.forRoot({
      transport:{
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth:{
            user: 'hedikhabthani4@gmail.com',
            pass: 'jyhw vlfe wsgf whwx',
          },
        },
      })
  ],
  controllers: [UserController],
  providers: [UserService, MySQLService, MailService],
  exports: [UserService],
})
export class UserModule {}

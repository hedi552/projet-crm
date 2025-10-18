import { Module } from '@nestjs/common';
import { TacheController } from './tache.controller';
import { TacheService } from './tache.service';
import { MySQLService } from 'src/database/database.service';
import { MailerModule } from '@nestjs-modules/mailer';
import { MailService } from 'src/mail/mail.service';

@Module({
  imports:[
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
  controllers: [TacheController],
  providers: [TacheService, MySQLService, MailService]
})
export class TacheModule {}

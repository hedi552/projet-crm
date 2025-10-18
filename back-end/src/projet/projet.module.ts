import { Module } from '@nestjs/common';
import { ProjetController } from './projet.controller';
import { ProjetService } from './projet.service';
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
  controllers: [ProjetController],
  providers: [ProjetService, MySQLService, MailService]
})
export class ProjetModule {}

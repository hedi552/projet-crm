import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProjetModule } from './projet/projet.module';
import { DatabaseModule } from './database/database.module';
import { TacheModule } from './tache/tache.module';
import { UserModule } from './user/user.module';
import { JwtModule } from '@nestjs/jwt';
import { RolesGuard } from './auth/roles.guard';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './auth/JwtStrategy';
import { MailerModule } from '@nestjs-modules/mailer';

@Module({
  imports: [ProjetModule, DatabaseModule, TacheModule, UserModule,
    JwtModule.register({
      secret: 'abc123',
      signOptions: { expiresIn: '1h'},
    }),
    PassportModule,
    MailerModule.forRoot({
      transport:{
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth:{
          user: 'hedikhabthani4@gmail.com',
          pass: 'khabthani123',
        },
      },
    })
  ],
  controllers: [AppController],
  providers: [AppService,
   JwtStrategy,
   RolesGuard,
  ],
})
export class AppModule {}

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { MySQLService } from '../database/database.service';
import { UserLoginDto } from './dto/user-login.dto';
import { JwtService } from '@nestjs/jwt';
import { CreeUser } from './dto/cree-use.dto';
import { majUserDto } from './dto/maj-user.dto';
import { MailService } from 'src/mail/mail.service';


@Injectable()
export class UserService {
    constructor (
      private jwtservice: JwtService,
      private readonly mysqlService: MySQLService,
      private mailService: MailService) {}
    

    async login( user: UserLoginDto){
        const rows = await this.mysqlService.query('SELECT id, username, role FROM users WHERE username = ? AND password = ?', [user.username, user.password]);
        if (rows.length === 0){
            throw new UnauthorizedException
        }
        const userdata = rows[0];
        const payload = {
            sub: userdata.id,
            username: userdata.username,
            role: userdata.role,
        };
        const token = this.jwtservice.sign(payload);
        return {
            access_token: token,
            user: {
                 id: userdata.id,
                 username: userdata.username,
                role: userdata.role,
            }
        }
    }
    async ajouteruser( user: CreeUser){
        const result = await this.mysqlService.query('INSERT INTO users (username, password, nom, prenom, addressemail, role) VALUES (?,?,?,?,?,?);',[
            user.username,
            user.password,
            user.nom,
            user.prenom,
            user.addressemail,
            user.role,
        ]);

        await this.mailService.usercree(user.addressemail, user);

        return { message: "utilisateur ajouter avec succes"}
    }

    async majuser(iduser: number, majUser: majUserDto){
        const result = await this.mysqlService.query(`
            UPDATE users SET username = ?, password = ?, nom = ?, prenom = ?, addressemail = ?, role = ?
            WHERE id = ?`,[
                majUser.username,
                majUser.password,
                majUser.nom,
                majUser.prenom,
                majUser.addressemail,
                majUser.role,
                iduser
            ]) 
            const userdata = result[0];
            await this.mailService.userupdated(userdata.addressemail,majUser);
            return { message: "mise a jour fait avec succee"}
    }
    
    async effaceruser(iduser: number){
        const result = await this.mysqlService.query(`
            DELETE FROM users WHERE id = ?`,[iduser])
        return {message : "effacer avec succee"}
    }
}

import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { CreeTacheDto } from 'src/tache/dto/cree-tache.dto';


@Injectable()
export class MailService {
  constructor(private readonly mailerService: MailerService) {}

  async usercree(to: string, data: any) {
    await this.mailerService.sendMail({
      to,
      subject: 'Cree avec succee',
      text: `votre compte a ete cree avec succee ${data.username, data.password, data.addressemail}!`,
      html: `<b>Votre compte a ete cree avec succee le nom d'utilisateur: ${data.username}, mot de passe ${data.password} et address email ${data.addressemail}</b>`,
    });
  }

  async userupdated(to: string, data: any){
    await this.mailerService.sendMail({
        to,
        subject: 'Mis a jour avec succee',
        html: `<b> Votre compte a ete mis a jour avec succee votre donne sont :
        <br>  nom d'utilisateur: ${data.username}, mot de passe ${data.password} et address email ${data.addressemail} <br>`
    });
  }

  async tacheassign(to: string, data: any){
    await this.mailerService.sendMail({
        to,
        subject: `Vous avez ete assigner a une tache sous le projet ${data.NomTache}` ,
        html:`<b>les details sont:<b> <b>Nom: ${data.NomTache}<b> <b>Description: ${data.Description}<b> <b>Superviseur: ${data.Superviseur}<b><b>DateDebut: ${data.Datedebut}<b><b>DateFin: ${data.Datefin}<b>`
    });
  }
  async tacheupdate(to: string, data: any){
    await this.mailerService.sendMail({
    to,
    subject: `La tache  ${data.NomTache} a ete modifier` ,
        html:`<b>les details sont:<b> <b>Nom: ${data.NomTache}<b> <b>Description: ${data.Description}<b> <b>Superviseur: ${data.Superviseur}<b><b>DateDebut: ${data.Datedebut}<b><b>DateFin: ${data.Datefin}<b>`
    });
  }
  async projetcree(to: string, data: any){
    await this.mailerService.sendMail({
    to,
    subject: `Projet  ${data.NomProjet} a ete cree` ,
        html:`<b>les details sont:<b> <b>Nom: ${data.NomProjet}<b> <b>Description: ${data.Description}<b> <b>Superviseur: ${data.Superviseur}<b><b>DateDebut: ${data.Datedebut}<b><b>DateFin: ${data.Datefin}<b>`
    });
  }

}

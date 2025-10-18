import { Injectable } from '@nestjs/common';
import { MySQLService } from '../database/database.service';
import { CreeProjetDto } from './dto/cree-projet.dto';
import { MajProjetDto } from './dto/maj-projet.dto';
import { NotFoundException } from '@nestjs/common';
import { MailService } from 'src/mail/mail.service';



@Injectable()
export class ProjetService {
  constructor(private readonly mysqlService: MySQLService,
    private mailService: MailService
  ) {}


async tousProjet(status: string | undefined, username: string) {
  let sql = 'SELECT * FROM Projet WHERE Superviseur = ? OR Employee = ?';
  const params = [username, username];

  if (status) {
    sql += ' AND Status = ?';
    params.push(status);
  }

  const projets = await this.mysqlService.query(sql, params); // ✅ FIXED
  return projets;
}


  async projet(id: number){
    const result = await this.mysqlService.query('SELECT * FROM projet WHERE idProjet = ?',[id]);
    if(result.length === 0){
      throw new NotFoundException(`Aucun projet trouvé avec l'id "${id}"`)
    }
    return result;
  }

  //POST

  async creeProjet(projet: CreeProjetDto, fichier?: Express.Multer.File) {
  const sql = `INSERT INTO projet 
  (NomProjet, Description, Superviseur, Employee, Datedebut, Datefin, Status, fichier, fichier_type, fichier_nom) 
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  await this.mysqlService.query(sql, [
  projet.NomProjet,
  projet.Description,
  projet.Superviseur,
  projet.Employee,
  projet.Datedebut,
  projet.Datefin,
  projet.Status,
  fichier?.buffer || null,
  fichier?.mimetype || null,
  fichier?.originalname || null,
]);

    const mailsup = await this.mysqlService.query("SELECT addressemail FROM users WHERE role = 'superviseur' AND username = ?",[projet.Superviseur]);
    const mailemp = await this.mysqlService.query("SELECT addressemail FROM users WHERE role = 'employee' AND username = ?",[projet.Employee]);
    await this.mailService.projetcree(mailsup[0].addressemail,projet);
    await this.mailService.projetcree(mailemp[0].addressemail,projet);
    return { message: 'Project cree avec succee'}
  }

  //PATCH

  async maj(idProjet: number, majProjet: MajProjetDto) {
  let sql = `
    UPDATE projet
    SET NomProjet = ?, Description = ?, Superviseur = ?, Employee = ?, Datedebut = ?, Datefin = ?, Status = ?
    WHERE idProjet = ?
  `;
  const result = await this.mysqlService.query(sql,[
    majProjet.NomProjet,
    majProjet.Description,
    majProjet.Superviseur,
    majProjet.Employee,
    majProjet.Datedebut,
    majProjet.Datefin,
    majProjet.Status,
    idProjet
  ] ) ;
  return result;
}


  //DELETE
  async supprimer(id: number){
    const sql = "DELETE FROM projet WHERE idProjet = ?"
    const result = await this.mysqlService.query(sql,[id]);
    return {message : "Supprimer avec succee"}
  }


  async getFichier(idProjet: number): Promise<Buffer | null> {
  const result = await this.mysqlService.query('SELECT fichier FROM projet WHERE idProjet = ?', [idProjet]);
  return result[0]?.fichier || null;
}


}
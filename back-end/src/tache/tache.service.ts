import { Injectable } from '@nestjs/common';
import { MySQLService } from '../database/database.service';
import { NotFoundException } from '@nestjs/common';
import { CreeTacheDto } from './dto/cree-tache.dto';
import { MajTacheDto } from './dto/maj-tache.dto';
import { MailService } from 'src/mail/mail.service';
import { BadRequestException } from '@nestjs/common';

@Injectable()
export class TacheService {
    constructor(private readonly mysqlService: MySQLService,
        private mailService: MailService
    ) {}
    async tousTache(idProjet: number ,status?: 'TO DO' | 'DONE' | 'IN PROGRESS'){
        if(status){
            const result = await this.mysqlService.query(
                `SELECT NumTache, NomTache, Description, Superviseur, Employee, Status, Datedebut, Datefin 
                FROM tache WHERE Status = ? AND idProjet = ?`,[status, idProjet]);
            if(result.length === 0 ) throw new NotFoundException (`Aucune tache trouvé avec le status "${status}"`)
            return result;
        }
        const result = await this.mysqlService.query(
            `SELECT NumTache, NomTache, Description, Superviseur, Employee, Status, Datedebut, Datefin 
            FROM tache WHERE idProjet = ?`,[idProjet])
        if (result === 0 ) throw new NotFoundException ("Aucune tache est trouve")
        return result;
    }
    async tache(idProjet: number,NumTache: number){
        const result = await this.mysqlService.query(
            `SELECT NumTache, NomTache, Description, Superviseur, Employee, Status, Datedebut, Datefin 
            FROM tache WHERE NumTache = ? AND idProjet = ?`,[NumTache,idProjet])
        return result;
    }
    async creeTache(idProjet: number, tache: CreeTacheDto){
        const result = await this.mysqlService.query(
            `INSERT INTO tache (idProjet, NumTache, NomTache, Description, Superviseur, Employee, Status, Datedebut, Datefin) 
            VALUES (?,?,?,?,?,?,?,?,?)`,[
            idProjet,
            tache.NumTache,
            tache.NomTache,
            tache.Description,
            tache.Superviseur,
            tache.Employee,
            tache.Status,
            tache.Datedebut,
            tache.Datefin,
        ])
        const data = await this.mysqlService.query("SELECT addressemail FROM users where username = ?",[tache.Employee]);
        const mailrcv = data[0];
        await this.mailService.tacheassign(mailrcv.addressemail, tache);

        return { message: "Tache cree avec succee"}
    }

    async majTache(NumTache: number, tache: MajTacheDto){
        const result = await this.mysqlService.query(
            `UPDATE tache SET 
            NomTache = ?, Description = ?, Superviseur = ?, Employee = ?, Status = ?, Datedebut = ?, Datefin = ? 
            WHERE NumTache = ?`,[
            tache.NomTache,
            tache.Description,
            tache.Superviseur,
            tache.Employee,
            tache.Status,
            tache.Datedebut,
            tache.Datefin,
            NumTache
        ])
        const maildata = await this.mysqlService.query("SELECT * FROM tache WHERE NumTache = ?",[NumTache]);
        const data = await this.mysqlService.query("SELECT addressemail FROM users where username = ?",[tache.Employee]);
        const mailrcv = data[0];
        await this.mailService.tacheupdate(mailrcv.addressemail,maildata[0]);
        return { message : "Tache met a jour avec succee"}
    }


    async supprimerTache(NumTache: number){
        const result = await this.mysqlService.query("DELETE FROM tache WHERE NumTache = ?",[NumTache]);
        return { message: "Tache supprimer avec succee"}
    }

    // src/tache/tache.service.ts
async soumettreTache(
  NumTache: number,
  idEmployee: number,
  fichier: Express.Multer.File
) {
  if (!fichier) {
    throw new BadRequestException('Fichier requis.');
  }

  const sql = `
    INSERT INTO tache_submission(idTache, SubmittedBy, fichier, fichier_type, fichier_name, date_submission)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  const params = [
    NumTache,
    Number(idEmployee),
    fichier.buffer,
    fichier.mimetype,
    fichier.originalname,
    new Date()
  ];

  await this.mysqlService.query(sql, params);

  return { message: 'Soumission enregistrée avec succès.' };
}

async getSoumissionByTache(NumTache: number) {
  const sql = `SELECT fichier, fichier_type, fichier_name FROM tache_submission WHERE idTache = ? 
  ORDER BY date_submission DESC LIMIT 1`;
  const result = await this.mysqlService.query(sql, [NumTache]);

  if (result.length === 0) return null;

  return result[0];
}


}

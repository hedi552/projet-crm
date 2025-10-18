import { Body, Controller,Delete, Get, Param, Patch, Post, Query, ParseIntPipe, 
    ValidationPipe, Req, UploadedFile, UseInterceptors, Res } from '@nestjs/common';
import { ProjetService } from './projet.service';
import { CreeProjetDto } from './dto/cree-projet.dto';
import { MajProjetDto } from './dto/maj-projet.dto';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Request } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import { NotFoundException } from '@nestjs/common';
import { fileTypeFromBuffer } from 'file-type';
import { MySQLService } from 'src/database/database.service';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { BadRequestException } from '@nestjs/common';


@Controller('projet')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProjetController {
    
    constructor(private readonly mysqlService: MySQLService,
        private readonly projetservice: ProjetService) {}

    @Get()
    @Roles('superviseur', 'employee')
    async tousProjet(
        @Req() req: Request,
        @Query('status') status?: 'TO DO' | 'DONE' | 'IN PROGRESS'
) {
  const username = (req.user as any).username;
  const result =  await this.projetservice.tousProjet(status, username);
  return Array.isArray(result) ? result : [result];
}

    @Get(':idProjet')
    @Roles('superviseur')
    async projet(@Param ('idProjet', ParseIntPipe) idProjet: number ){
        return await this.projetservice.projet(idProjet);
    }

    
    @Post()
    @Roles('superviseur')
    @UseInterceptors(FileInterceptor('fichier'))
    async creeProjet(@Body(ValidationPipe) projet: CreeProjetDto,
            @UploadedFile() fichier: Express.Multer.File,){
        return await this.projetservice.creeProjet(projet, fichier);
    }
    

    @Patch(':idProjet')
@Roles('superviseur')
@UseInterceptors(FileInterceptor('fichier')) // If file is optional
async maj(
  @Param('idProjet', ParseIntPipe) idProjet: number,
  @UploadedFile() fichier: Express.Multer.File,
  @Body() body: MajProjetDto
) {
  return this.projetservice.maj(idProjet, body); // You'll need to accept `fichier` in service
}

    @Delete(':idProjet')
    @Roles('superviseur')
    async supprimer(@Param('idProjet', ParseIntPipe) idProjet: number){
        return await this.projetservice.supprimer(idProjet);
    }

@Get(':idProjet/fichier')
@Roles('superviseur', 'employee')
async telechargerFichierProjet(@Param('idProjet', ParseIntPipe) idProjet: number,
 @Res() res: Response) {
  const result = await this.mysqlService.query(
    `SELECT fichier, fichier_type, fichier_nom FROM projet WHERE idProjet = ?`,
    [idProjet]
  );

  const fichier = result[0]?.fichier;
  const type = result[0]?.fichier_type || 'application/octet-stream';
  let name = result[0]?.fichier_nom || `projet_${idProjet}.bin`;

  if (!fichier) {
    throw new NotFoundException('Fichier non trouvé');
  }

  // Force extension fallback if missing
  if (!name.includes('.')) {
    // Default to .pdf or whatever makes sense for your files
    name = `${name}.pdf`;
  }

  res.setHeader('Content-Type', type);
  res.setHeader('Content-Disposition', `attachment; filename="${name}"`);
  res.send(fichier);
}





}

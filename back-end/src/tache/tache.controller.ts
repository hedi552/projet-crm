import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, ValidationPipe, BadRequestException, Req, Res,  UploadedFile, NotFoundException } from '@nestjs/common';
import { TacheService } from './tache.service';
import { CreeTacheDto } from './dto/cree-tache.dto';
import { MajTacheDto } from './dto/maj-tache.dto';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { FileInterceptor } from '@nestjs/platform-express';
import { UseInterceptors } from '@nestjs/common';
import { Response } from 'express';

@Controller('projet/:idProjet/tache')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TacheController {
    constructor(private readonly tacheservice: TacheService) {}


    @Get()
    async tousTaches(@Param('idProjet', ParseIntPipe) idProjet: number,
     @Query('status') status?: 'TO DO' | 'DONE' | 'IN PROGRESS'){
        return await this.tacheservice.tousTache(idProjet, status)
    }

    @Get(':NumTache')
    @Roles('superviseur')
    async tache(@Param('idProjet', ParseIntPipe) idProjet: number,
          @Param('NumTache',ParseIntPipe) NumTache: number
          ){
        return await this.tacheservice.tache(idProjet,NumTache);
    }


  @Post()
@Roles('superviseur')
async creeTache(
  @Param('idProjet', ParseIntPipe) idProjet: number,
  @Body(ValidationPipe) tache: CreeTacheDto,
) {
  return this.tacheservice.creeTache(idProjet, tache);
}

    @Patch(':NumTache')
    @Roles('superviseur')
    async majTache(@Param('NumTache',ParseIntPipe) NumTache:number,
    @Body(ValidationPipe) tache: MajTacheDto){
        return await this.tacheservice.majTache(NumTache,tache);
    }

    @Delete(':NumTache')
    @Roles('superviseur')
    async supprimerTache(@Param('NumTache',ParseIntPipe) NumTache:number){
        return await this.tacheservice.supprimerTache(NumTache);
    }


@Post(':NumTache/soumettre')
@Roles('employee')
@UseInterceptors(FileInterceptor('fichier'))
async soumettreTache(
  @Param('NumTache', ParseIntPipe) NumTache: number,
  @UploadedFile() fichier: Express.Multer.File,
  @Req() req
) {
  const idEmployee = req.user?.userId;
  return this.tacheservice.soumettreTache(NumTache, idEmployee, fichier);
}
@Get(':NumTache/soumission')
@Roles('superviseur')
async telechargerSoumissionTache(
  @Param('NumTache', ParseIntPipe) NumTache: number,
  @Res() res: Response
) {
  const result = await this.tacheservice.getSoumissionByTache(NumTache);
  if (!result) {
    throw new NotFoundException('Soumission non trouvée');
  }

  res.setHeader('Content-Type', result.fichier_type);
  res.setHeader('Content-Disposition', `attachment; filename="${result.fichier_name}"`);
  res.send(result.fichier);
}

    



}

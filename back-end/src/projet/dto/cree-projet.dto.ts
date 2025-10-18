import { IsString, IsEnum, IsNotEmpty } from "class-validator";


export class CreeProjetDto{
    @IsString()
    @IsNotEmpty()
    NomProjet: string;
    @IsString()
    @IsNotEmpty()
    Description: string;
    @IsString()
    @IsNotEmpty()
    Superviseur: string;
    @IsString()
    @IsNotEmpty()
    Employee: string;
    @IsNotEmpty()
    Datedebut: Date;
    @IsNotEmpty()
    Datefin: Date;

    @IsEnum(["TO DO", "DONE", "IN PROGRESS"],{
        message: 'Choisir une de ces etat TO DO, DONE ou IN PROGRESS'
    })
    Status: "TO DO" | "DONE" | "IN PROGRESS";
}
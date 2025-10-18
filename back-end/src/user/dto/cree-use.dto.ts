import { IsEmail, IsEnum, IsString } from "class-validator";




export class CreeUser{
    @IsString()
    username: string;
    @IsString()
    password: string;
    @IsString()
    nom: string;
    @IsString()
    prenom: string;

    addressemail: string;
    @IsEnum(['superviseur', 'employee'],{
        message: "Choissir un role valide"
    })
    role: 'superviseur' | "employee";

}
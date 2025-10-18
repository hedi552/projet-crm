import { CreeProjetDto } from "./cree-projet.dto"
import { PartialType } from "@nestjs/mapped-types"


export class MajProjetDto extends PartialType(CreeProjetDto){ }
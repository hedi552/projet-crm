import { PartialType } from "@nestjs/mapped-types"
import { CreeTacheDto } from "./cree-tache.dto"


export class MajTacheDto extends PartialType(CreeTacheDto){ }
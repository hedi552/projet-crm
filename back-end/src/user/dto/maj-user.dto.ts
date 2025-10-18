import { CreeUser } from "./cree-use.dto";
import { PartialType } from "@nestjs/mapped-types";

export class majUserDto extends PartialType(CreeUser){}
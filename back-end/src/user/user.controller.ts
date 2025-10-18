import { Body, Controller, Delete, Param, ParseIntPipe, 
    Patch, Post, ValidationPipe } from '@nestjs/common';
import { UserLoginDto } from './dto/user-login.dto';
import { UserService } from './user.service';
import { CreeUser } from './dto/cree-use.dto';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { majUserDto } from './dto/maj-user.dto';


@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}


    @Post('login')
    async login(@Body() user: UserLoginDto){
        return await this.userService.login(user); 
    }


    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('superviseur')
    async ajouteruser(@Body(ValidationPipe) user: CreeUser){
        return await this.userService.ajouteruser(user);
    }

    @Patch(':iduser')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('superviseur')
    async majuser(
        @Param('iduser', ParseIntPipe) iduser: number,
        @Body(ValidationPipe) majUser: majUserDto){
            return await this.userService.majuser(iduser, majUser)
    }


    @Delete(':iduser')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('superviseur')
    async effaceruser(@Param('iduser', ParseIntPipe) iduser: number){
        return await this.userService.effaceruser(iduser)
    }

}

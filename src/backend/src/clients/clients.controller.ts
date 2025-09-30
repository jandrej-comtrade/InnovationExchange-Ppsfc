import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { CreateClientProfileDto } from './dto/create-client-profile.dto';
import { UpdateClientProfileDto } from './dto/update-client-profile.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { MockJwtAuthGuard } from '../auth/guards/mock-jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Public } from '../auth/decorators/public.decorator';

@ApiTags('Clients')
@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Post()
  @UseGuards(MockJwtAuthGuard, RolesGuard)
  @Roles('advisor', 'admin')
  @ApiOperation({ summary: 'Create a new client session' })
  @ApiResponse({ status: 201, description: 'Client session created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid request data' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiBearerAuth()
  async create(@Body() createClientDto: CreateClientDto, @Req() req) {
    return this.clientsService.create(createClientDto, req.user.id);
  }

  @Get()
  @UseGuards(MockJwtAuthGuard, RolesGuard)
  @Roles('advisor', 'admin')
  @ApiOperation({ summary: 'Get all clients' })
  @ApiResponse({ status: 200, description: 'Clients retrieved successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiBearerAuth()
  async findAll(@Req() req, @Query('createdBy') createdBy?: string) {
    return this.clientsService.findAll(createdBy || req.user.id);
  }

  @Get('stats')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({ summary: 'Get client statistics' })
  @ApiResponse({ status: 200, description: 'Client statistics retrieved' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiBearerAuth()
  async getStats() {
    return this.clientsService.getClientStats();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Get client by ID' })
  @ApiResponse({ status: 200, description: 'Client retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Client not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiBearerAuth()
  async findOne(@Param('id') id: string, @Req() req) {
    // Check if user has access to this client
    const client = await this.clientsService.findOne(id);
    
    // Allow access if user is admin, advisor who created the client, or client themselves
    if (req.user.role === 'admin' || 
        req.user.role === 'advisor' && client.createdBy === req.user.id ||
        req.user.role === 'client' && client.id === req.user.sub) {
      return client;
    }
    
    throw new Error('Access denied');
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update client' })
  @ApiResponse({ status: 200, description: 'Client updated successfully' })
  @ApiResponse({ status: 404, description: 'Client not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiBearerAuth()
  async update(@Param('id') id: string, @Body() updateClientDto: UpdateClientDto, @Req() req) {
    // Check access permissions
    const client = await this.clientsService.findOne(id);
    if (req.user.role !== 'admin' && 
        req.user.role !== 'advisor' && 
        client.createdBy !== req.user.id) {
      throw new Error('Access denied');
    }

    return this.clientsService.update(id, updateClientDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({ summary: 'Delete client' })
  @ApiResponse({ status: 200, description: 'Client deleted successfully' })
  @ApiResponse({ status: 404, description: 'Client not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiBearerAuth()
  async remove(@Param('id') id: string) {
    return this.clientsService.remove(id);
  }

  @Post(':id/profiles')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create client profile' })
  @ApiResponse({ status: 201, description: 'Client profile created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid request data' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiBearerAuth()
  async createProfile(
    @Param('id') id: string,
    @Body() createProfileDto: CreateClientProfileDto,
    @Req() req,
  ) {
    // Check access permissions
    const client = await this.clientsService.findOne(id);
    if (req.user.role !== 'admin' && 
        req.user.role !== 'advisor' && 
        client.createdBy !== req.user.id) {
      throw new Error('Access denied');
    }

    return this.clientsService.createProfile(id, createProfileDto);
  }

  @Patch(':id/profiles/:profileId')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Update client profile' })
  @ApiResponse({ status: 200, description: 'Client profile updated successfully' })
  @ApiResponse({ status: 404, description: 'Client profile not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiBearerAuth()
  async updateProfile(
    @Param('id') id: string,
    @Param('profileId') profileId: string,
    @Body() updateProfileDto: UpdateClientProfileDto,
    @Req() req,
  ) {
    // Check access permissions
    const client = await this.clientsService.findOne(id);
    if (req.user.role !== 'admin' && 
        req.user.role !== 'advisor' && 
        client.createdBy !== req.user.id) {
      throw new Error('Access denied');
    }

    return this.clientsService.updateProfile(id, profileId, updateProfileDto);
  }

  @Post(':id/extend-session')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Extend client session' })
  @ApiResponse({ status: 200, description: 'Session extended successfully' })
  @ApiResponse({ status: 404, description: 'Client not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiBearerAuth()
  async extendSession(@Param('id') id: string, @Req() req) {
    // Check access permissions
    const client = await this.clientsService.findOne(id);
    if (req.user.role !== 'admin' && 
        req.user.role !== 'advisor' && 
        client.createdBy !== req.user.id) {
      throw new Error('Access denied');
    }

    return this.clientsService.extendSession(id);
  }
}


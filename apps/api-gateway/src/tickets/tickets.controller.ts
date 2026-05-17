import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TicketsService } from './tickets.service';
import { CheckInTicketDto, PurchaseTicketDto } from '@app/common';

@Controller('tickets')
@UseGuards(AuthGuard('jwt'))
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post('purchase')
  purchase(
    @Body() data: PurchaseTicketDto,
    @Request() req: { user: { userId: string } },
  ) {
    return this.ticketsService.purchase(data, req.user.userId);
  }

  @Get('my-tickets')
  findMyTickets(@Request() req: { user: { userId: string } }) {
    return this.ticketsService.findMyTickets(req.user.userId);
  }

  @Get(':id')
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.ticketsService.findOne(id, req.user.userId);
  }

  @Post(':id/cancel')
  cancel(
    @Param('id', ParseUUIDPipe) id: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.ticketsService.cancel(id, req.user.userId);
  }

  @Post('check-in')
  checkIn(
    @Body() data: CheckInTicketDto,
    @Request() req: { user: { userId: string } },
  ) {
    return this.ticketsService.checkIn(data, req.user.userId);
  }

  @Get('event/:eventId')
  findEventTicket(
    @Param('eventId', ParseUUIDPipe) eventId: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.ticketsService.findEventTicket(eventId, req.user.userId);
  }
}

import { Controller,Post,Body } from '@nestjs/common';
import { CheckoutService } from './checkout.service';
import { CheckoutDto } from '../common/dto/checkout.dto';


@Controller('shipping')
export class CheckoutController {
    constructor(private readonly checkoutService: CheckoutService) {}

    @Post()
    checkout(@Body() body: CheckoutDto) {
        console.log(body);
        return this.checkoutService.checkout(body);
    }
}

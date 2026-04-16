import { Injectable } from '@nestjs/common';
import { CheckoutDto } from '../common/dto/checkout.dto';


@Injectable()
export class CheckoutService {

    checkout(body:CheckoutDto) {
        return {
            message:"checkout successfull" }
}
}
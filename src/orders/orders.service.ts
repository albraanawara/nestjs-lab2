import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order } from './schemas/order.schema';
import type { OrderDocument } from './schemas/order.schema';
import type { CreateOrderDto } from './dto/create-order.dto';
import type { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
  ) {}

  async create(data: CreateOrderDto) {
    const order = await this.orderModel.create(data);
    return order;
  }

  async findAll() {
    return this.orderModel.find().exec();
  }

  async findOne(id: string) {
    const order = await this.orderModel.findById(id);
    if (!order) throw new NotFoundException(`Order with id ${id} not found`);
    return order;
  }

  async update(id: string, data: UpdateOrderDto) {
    const order = await this.orderModel
      .findByIdAndUpdate(id, data, { new: true })
      .exec();
    if (!order) throw new NotFoundException(`Order with id ${id} not found`);
    return order;
  }

  async remove(id: string) {
    const order = await this.orderModel.findByIdAndDelete(id).exec();
    if (!order) throw new NotFoundException(`Order with id ${id} not found`);
    return { deleted: true };
  }
}

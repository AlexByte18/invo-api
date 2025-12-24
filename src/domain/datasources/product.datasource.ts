import { UpdateProductDto } from './../dtos/products/update-product';
import { ProductEntity } from '../entities/product.entity';
import { CreateProductDto } from "../dtos/products";

export abstract class ProductDatasourse {
  abstract create ( createTodoDto: CreateProductDto): Promise<ProductEntity>;
  abstract getAll(): Promise<ProductEntity[]>;
  abstract findById( id: number ): Promise<ProductEntity>;
  abstract updateById(updateProductDto: UpdateProductDto): Promise<ProductEntity>;
  abstract deleteById(id: number): Promise<ProductEntity>;
}
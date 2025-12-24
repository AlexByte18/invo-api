
import { CreateProductDto, ProductDatasourse, ProductEntity, UpdateProductDto } from "../../domain";
import { prisma } from '../../data/postgres';

export class ProductDataSourceImpl implements ProductDatasourse {

  async create(createTodoDto: CreateProductDto): Promise<ProductEntity> {
    const createdProduct = await prisma.product.create({
      data: createTodoDto,
    });

    return ProductEntity.fromObject(createdProduct);
  }

  async getAll(): Promise<ProductEntity[]> {
    const products = await prisma.product.findMany();
    return products.map( (product: { [key: string]: any; }) => ProductEntity.fromObject(product));
  }

  async findById(id: number): Promise<ProductEntity> {
    const product = await prisma.product.findFirst({
      where: { id }
    })

    if (!product) throw new Error(`Product with id ${ id } not found`);

    return ProductEntity.fromObject(product)
  }

  async updateById(updateProductDto: UpdateProductDto): Promise<ProductEntity> {
    const product = await this.findById( updateProductDto.id );

    const updatedProduct = await prisma.product.update({
      where: { id: product.id },
      data: updateProductDto.values
    });

    return ProductEntity.fromObject(updatedProduct);
  }

  async deleteById(id: number): Promise<ProductEntity> {
    const product = await this.findById( id );

    const deletedProduct = await prisma.product.delete({
      where: { id: product.id }
    })

    return ProductEntity.fromObject(deletedProduct);
  }


}
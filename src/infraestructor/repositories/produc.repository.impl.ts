import { CreateProductDto, ProductDatasourse, ProductEntity, UpdateProductDto } from "../../domain";

export class ProductRepositoryImpl implements ProductDatasourse {

  constructor(
    private readonly dataSource: ProductDatasourse,
  ) {}
  
  async create(createTodoDto: CreateProductDto): Promise<ProductEntity> {
    return this.dataSource.create( createTodoDto );
  }

  async getAll(): Promise<ProductEntity[]> {
    return this.dataSource.getAll();
  }

  async findById(id: number): Promise<ProductEntity> {
    return this.dataSource.findById( id );
  }

  async updateById(updateProductDto: UpdateProductDto): Promise<ProductEntity> {
    return this.dataSource.updateById( updateProductDto );
  }

  async deleteById(id: number): Promise<ProductEntity> {
    return this.dataSource.deleteById( id );
  }


}
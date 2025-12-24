import { CreateProductDto } from './../../domain/dtos/products/create-product';
import { Request, Response } from "express";
import { CreateProduct, DeleteProduct, GetProduct, GetProducts, ProductRepository, UpdateProduct, UpdateProductDto } from '../../domain';

export class ProductsController {

  constructor(
    private readonly productRepository: ProductRepository,
  ) {}

  public getProducts = (request: Request, response: Response) => {
    new GetProducts(this.productRepository)
    .execute()
    .then(products => response.json(products))
    .catch(error => response.status(400).json({error}));
  }

  public getProductById = (request: Request, response: Response) => {
    const id = +request.params.id;
    
    new GetProduct(this.productRepository)
    .execute(id)
    .then(product => response.json(product))
    .catch(error => response.status(400).json({error}));
  }

  public create = (request: Request, response: Response) => {
    console.log("🚀 ~ ProductsController ~ create")
    const [error, createProductDto] = CreateProductDto.create(request.body);
    if (error) return response.status(400).json({error});
    
    new CreateProduct(this.productRepository)
    .execute(createProductDto!)
    .then(product => response.json(product))
    .catch(error => response.status(400).json({error}));
  }

  public updateTodo = (request: Request, response: Response) => {
    const id = +request.params.id;
    const [error, updateProductDto] = UpdateProductDto.create({...request.body, id});
    if (error) return response.status(400).json({error});
    
    new UpdateProduct(this.productRepository)
    .execute(updateProductDto!)
    .then(product => response.json(product))
    .catch(error => response.status(400).json({error}));
  }

  public deleteProduct = (request: Request, response: Response) => {
    const id = +request.params.id;
    
    new DeleteProduct(this.productRepository)
    .execute(id)
    .then(product => response.json(product))
    .catch(error => response.status(400).json({error}));
  }
}
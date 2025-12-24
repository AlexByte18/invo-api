export class ProductEntity {
  constructor (
    public id: number,
    public name: string,
  ) {}


  public static fromObject( object: {[key: string]: any}): ProductEntity {
    const { id, name} = object;
    if (!id) throw new Error('Id is required');
    if (!name ) throw new Error('Name is required');

    return new ProductEntity(
      id,
      name
    )
  }
}
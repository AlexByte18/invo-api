export class UpdateProductDto {

  private constructor(
    public readonly id: number,
    public readonly name?: string,
  ) { }

  get values() {
    const returnObj: {[key: string]: any} = {};

    if ( this.id ) returnObj.id = this.id;
    if ( this.name ) returnObj.name = this.name;

    return returnObj;
  }
  
  static create(props: {[key: string]: any}): [string, undefined] | [undefined, UpdateProductDto] {

    const { id, name } = props;
    if (!name) return ['Name property is required', undefined];

    return [undefined, new UpdateProductDto(id, name)];
  }

}
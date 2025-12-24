interface Props {
  name?: string;
}

export class CreateProductDto {
  private constructor(
    public readonly name: string,
  ) {}

  static create (props: Props): [string, undefined] | [undefined, CreateProductDto] {

    const { name } = props;
    if (!name) return ['Name property is required', undefined];

    return [undefined, new CreateProductDto(name)];
  }
}
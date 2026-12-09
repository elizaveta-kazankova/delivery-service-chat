import { ProductProperty } from './product-property';

export class Category extends ProductProperty {
  constructor(model: Partial<Category> = {}) {
    super(model);

    Object.assign(this, model);
  }
}

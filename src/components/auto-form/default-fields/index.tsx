import { FieldUiRegistry } from "../types";
import { BooleanField } from "../fields/boolean-field";
import { StringField } from "../fields/string-field";
import { NumberInputUi } from "../fields/number-field";
import { EnumField } from "../fields/enum-field";
import { DateField } from "../fields/date-field";
import { ObjectField } from "../fields/object-field";
import { ArrayField } from "../fields/array-field";

export const defaultFieldUiRegistry: FieldUiRegistry = {
  boolean: {
    default: BooleanField,
  },
  string: {
    default: StringField,
  },
  number: {
    default: NumberInputUi,
  },
  enum: {
    default: EnumField,
  },
  date: {
    default: DateField,
  },
  object: {
    default: ObjectField,
  },
  array: {
    default: ArrayField,
  },
};

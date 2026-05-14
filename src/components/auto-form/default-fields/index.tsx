import { ArrayField } from "../fields/array-field";
import { BooleanField } from "../fields/boolean-field";
import { DateField } from "../fields/date-field";
import { EnumField } from "../fields/enum-field";
import { NumberInputUi } from "../fields/number-field";
import { ObjectField } from "../fields/object-field";
import { StringField } from "../fields/string-field";
import type { FieldUiRegistry } from "../types";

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

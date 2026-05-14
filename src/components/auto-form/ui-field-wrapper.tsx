"use client";

import {
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Field,
} from "@/components/ui/field";
import { ComponentProps } from "react";
const FieldComponents = {
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
};

export type UiFieldWrapperChildrenProps = {
  FieldContent: typeof FieldContent;
  FieldDescription: typeof FieldDescription;
  FieldError: typeof FieldError;
  FieldGroup: typeof FieldGroup;
  FieldLabel: typeof FieldLabel;
};

export type UiFieldWrapperProps = Omit<
  ComponentProps<typeof Field>,
  "children"
> & {
  children: (props: UiFieldWrapperChildrenProps) => React.ReactNode;
};

export function UiFieldWrapper({ children, ...props }: UiFieldWrapperProps) {
  return (
    <Field {...props}>
      {children({
        ...FieldComponents,
      })}
    </Field>
  );
}

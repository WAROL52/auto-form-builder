import { useForm } from "@tanstack/react-form";
import type * as z from "zod";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import { AutoFormField } from "./auto-form-field";
import { AutoFormStepper } from "./auto-form-stepper";
import type {
  AutoFormProps,
  FieldConfig,
  InferObjectShape,
  ZodShape,
} from "./types";
import { unwrapZodType } from "./utils";

export function AutoForm<Shape extends ZodShape, T extends z.ZodObject<Shape>>(
  props: AutoFormProps<Shape, T>,
) {
  return <AutoFormFlat {...props} />;
}

AutoForm.Stepper = AutoFormStepper;

function AutoFormFlat<Shape extends ZodShape, T extends z.ZodObject<Shape>>(
  props: AutoFormProps<Shape, T>,
) {
  const {
    schema,
    onSubmit,
    defaultValues,
    submitLabel = "Submit",
    submitClassName,
    formClassName,
    children,
    hideSubmit,
    fieldConfig,
  } = props;

  // Classic flat mode
  const form = useForm({
    defaultValues: defaultValues as any,
    validators: {
      onChange: schema as any,
    },
    onSubmit: async ({ value }) => {
      await onSubmit(value as z.infer<T>);
    },
  });

  const unwrappedSchema: any = unwrapZodType(schema);
  let fields: [string, z.ZodTypeAny][] = [];

  const typeName = unwrappedSchema?.type || unwrappedSchema?._def?.typeName;
  if (typeName === "object" || typeName === "ZodObject") {
    fields = Object.entries(unwrappedSchema.shape || {});
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      className={cn("space-y-6", formClassName)}
    >
      <FieldGroup className="grid grid-cols-12 gap-6 items-start">
        {fields.map(([name, fieldSchema]) => {
          const config = fieldConfig?.[name] as FieldConfig | undefined;
          return (
            <AutoFormField
              key={name}
              form={form}
              name={name}
              schema={fieldSchema}
              config={config}
              allConfig={fieldConfig}
              fieldUi={props.fieldUi}
            />
          );
        })}
      </FieldGroup>

      {children}

      {!hideSubmit && (
        <Button type="submit" className={submitClassName}>
          {submitLabel}
        </Button>
      )}
    </form>
  );
}

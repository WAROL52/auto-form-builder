import React from "react";
import type { z } from "zod";
import { Field } from "@tanstack/react-form";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field";
import { cn } from "@/lib/utils";
import type { AutoFormFieldComponent } from "../types";
import { getZodArrayMeta } from "../utils";
import { AutoFormField } from "../auto-form-field";

export const ArrayField: AutoFormFieldComponent<z.ZodArray<any>> = ({
  form,
  name,
  label,
  description,
  config,
  colSpanClass,
  schema,
  allConfig,
  isInvalid,
}) => {
  const meta = getZodArrayMeta(schema);
  const isCollapsible = config.collapsible !== false;

  return (
    <div className={cn(colSpanClass, config.className, "my-2")}>
      <div className="mb-2 flex items-center justify-between">
        <div>
          <FieldLabel>{label}</FieldLabel>
          {description && (
            <FieldDescription>{description}</FieldDescription>
          )}
        </div>
      </div>
      <Field
        form={form as any}
        name={name}
        mode="array"
        children={(arrayField: any) => {
          const items = arrayField.state.value || [];
          const canAdd = !config.maxItems || items.length < config.maxItems;

          return (
            <div className="space-y-4">
              {items.map((_: any, i: number) => {
                const itemName = `${name}[${i}]`;
                const itemLabel = config.itemLabel
                  ? config.itemLabel(i)
                  : `Item ${i + 1}`;
                const childConfig = {
                  ...allConfig[name],
                  label: itemLabel,
                };

                const itemContent = (
                  <div className="relative">
                    <div className="pr-10">
                      <AutoFormField
                        form={form}
                        name={itemName}
                        schema={meta.itemSchema as any}
                        config={childConfig}
                        allConfig={(allConfig[name] as any)?.[i] || {}}
                      />
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute top-0 right-0 text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => arrayField.removeValue(i)}
                      title={config.removeLabel || "Remove"}
                    >
                      <Trash2Icon className="w-4 h-4" />
                    </Button>
                  </div>
                );

                return (
                  <div
                    key={i}
                    className="border p-4 rounded-md relative bg-background/50"
                  >
                    {isCollapsible ? (
                      <Collapsible
                        defaultOpen={config.defaultOpen !== false}
                      >
                        <CollapsibleTrigger className="font-medium text-sm flex items-center mb-2">
                          {itemLabel}
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          {itemContent}
                        </CollapsibleContent>
                      </Collapsible>
                    ) : (
                      itemContent
                    )}
                  </div>
                );
              })}

              {canAdd && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => arrayField.pushValue(undefined)}
                  className="mt-2"
                >
                  <PlusIcon className="w-4 h-4 mr-2" />
                  {config.addLabel || "Add Item"}
                </Button>
              )}
              {isInvalid && (
                <FieldError errors={arrayField.state.meta.errors} />
              )}
            </div>
          );
        }}
      />
    </div>
  );
};

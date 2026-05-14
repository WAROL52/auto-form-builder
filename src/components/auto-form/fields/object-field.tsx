import React from "react";
import type { z } from "zod";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import type { AutoFormFieldComponent } from "../types";
import { unwrapZodType } from "../utils";
import { AutoFormField } from "../auto-form-field";

export const ObjectField: AutoFormFieldComponent<z.ZodObject<any>> = ({
  form,
  name,
  label,
  description,
  config,
  colSpanClass,
  schema,
  allConfig,
}) => {
  const unwrapped: any = unwrapZodType(schema);
  const childFields = Object.entries(unwrapped.shape || {});
  const isCollapsible = config.collapsible !== false;

  const content = (
    <div className="grid grid-cols-12 gap-5 mt-4">
      {childFields.map(([childName, childSchema]) => {
        const fullChildName = `${name}.${childName}`;
        const childConfig = (allConfig[name] as any)?.[childName] || {};
        return (
          <AutoFormField
            key={fullChildName}
            form={form}
            name={fullChildName}
            schema={childSchema as any}
            config={childConfig}
            allConfig={allConfig[name] || {}}
          />
        );
      })}
    </div>
  );

  return (
    <div className={cn(colSpanClass, config.className, "my-2")}>
      {isCollapsible ? (
        <Collapsible defaultOpen={config.defaultOpen !== false}>
          <CollapsibleTrigger
            className={cn(
              "flex w-full items-center justify-between font-semibold p-2 bg-muted/30 rounded-md",
              config.triggerClassName,
            )}
          >
            <div className="flex flex-col text-left">
              <span>{label}</span>
              {description && (
                <span className="text-sm font-normal text-muted-foreground">
                  {description}
                </span>
              )}
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent className={config.contentClassName}>
            <div className="p-2 border-l-2 ml-2 border-border/50">
              {content}
            </div>
          </CollapsibleContent>
        </Collapsible>
      ) : (
        <div className="border p-4 rounded-md shadow-sm">
          <div className="mb-4">
            <h4 className="font-semibold">{label}</h4>
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
          </div>
          {content}
        </div>
      )}
    </div>
  );
};

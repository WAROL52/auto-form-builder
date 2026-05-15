import { RejectPromiseValidator, useForm } from "@tanstack/react-form";
import { useState } from "react";
import type { z, ZodObject } from "zod";
import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperNav,
  StepperPanel,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/components/reui/stepper";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { AutoFormField } from "./auto-form-field";
import type { FieldConfig, ZodShape } from "./types";
import { unwrapZodType } from "./utils";
import { AutoFormStepperProps } from "./types-v2";

export function AutoFormStepper<
  Shape extends ZodShape,
  T extends z.ZodObject<Shape>,
>({
  schema,
  onSubmit,
  defaultValues,
  submitLabel = "Submit",
  submitClassName,
  fieldConfig,
  hideSubmit,
  steps = [],
  stepperOrientation = "horizontal",
  stepperClassName,
  nextLabel = "Next",
  prevLabel = "Previous",
  stepIndicators,
  onStepChange,
}: AutoFormStepperProps<Shape, T>) {
  const [activeStep, setActiveStep] = useState(1);

  const form = useForm({
    defaultValues: defaultValues,
    validators: {
      onChange: schema as RejectPromiseValidator<any>,
    },
    onSubmit: async ({ value }) => {
      await onSubmit(value as z.infer<T>);
    },
  });

  const unwrappedSchema: any = unwrapZodType(schema);
  const shape = unwrappedSchema.shape || {};

  const handleNext = async () => {
    const currentStepConfig = steps[activeStep - 1];
    if (!currentStepConfig) return;

    // Validate current step fields before moving forward
    let isValid = true;
    for (const fieldName of currentStepConfig.fields) {
      const fieldErrors = await form.validateField(
        fieldName as string,
        "change",
      );
      if (fieldErrors.length > 0) isValid = false;
    }

    if (!isValid) return;

    if (currentStepConfig.onStepComplete) {
      // Gather current field values
      const currentValues: any = {};
      for (const fieldName of currentStepConfig.fields) {
        currentValues[fieldName] = form.getFieldValue(fieldName as string);
      }

      const isComplete = await currentStepConfig.onStepComplete(currentValues);
      if (!isComplete) return;
    }

    const nextStep = activeStep + 1;
    setActiveStep(nextStep);
    onStepChange?.(nextStep);
  };

  const handlePrev = () => {
    const prevStep = Math.max(1, activeStep - 1);
    setActiveStep(prevStep);
    onStepChange?.(prevStep);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      className="space-y-8"
    >
      <Stepper
        value={activeStep}
        onValueChange={(val) => {
          // Allow clicking back directly via stepper triggers, but not forward without validation
          if (val < activeStep) {
            setActiveStep(val);
            onStepChange?.(val);
          }
        }}
        orientation={stepperOrientation}
        className={stepperClassName}
        indicators={stepIndicators}
      >
        <StepperNav>
          {steps.map((step, index) => {
            const stepNumber = index + 1;
            return (
              <StepperItem key={stepNumber} step={stepNumber}>
                <StepperTrigger>
                  <StepperIndicator>{stepNumber}</StepperIndicator>
                  <div className="flex flex-col text-left">
                    <StepperTitle>{step.title}</StepperTitle>
                    {step.description && (
                      <StepperDescription>
                        {step.description}
                      </StepperDescription>
                    )}
                  </div>
                </StepperTrigger>
                {index < steps.length - 1 && <StepperSeparator />}
              </StepperItem>
            );
          })}
        </StepperNav>

        <StepperPanel>
          {steps.map((step, index) => {
            const stepNumber = index + 1;
            return (
              <StepperContent key={stepNumber} value={stepNumber} forceMount>
                <div
                  style={{
                    display: activeStep === stepNumber ? "block" : "none",
                  }}
                >
                  <FieldGroup className="grid grid-cols-12 gap-6 items-start mt-4">
                    {step.fields.map((fieldName) => {
                      const fieldSchema = shape[fieldName as string];
                      if (!fieldSchema) return null;
                      const config = fieldConfig?.[fieldName] as
                        | FieldConfig
                        | undefined;
                      return (
                        <AutoFormField
                          key={fieldName as string}
                          form={form}
                          name={fieldName as string}
                          schema={fieldSchema}
                          config={config}
                          allConfig={fieldConfig}
                        />
                      );
                    })}
                  </FieldGroup>
                </div>
              </StepperContent>
            );
          })}
        </StepperPanel>
      </Stepper>

      <div className="flex items-center justify-between mt-6">
        <Button
          type="button"
          variant="outline"
          onClick={handlePrev}
          disabled={activeStep === 1}
        >
          {prevLabel}
        </Button>

        {activeStep < steps.length ? (
          <Button type="button" onClick={handleNext}>
            {nextLabel}
          </Button>
        ) : (
          !hideSubmit && (
            <Button type="submit" className={submitClassName}>
              {submitLabel}
            </Button>
          )
        )}
      </div>
    </form>
  );
}
